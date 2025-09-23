import os
import numpy as np
from flask import Flask, request, jsonify
from werkzeug.utils import secure_filename
from tensorflow.keras.models import load_model, Model
from tensorflow.keras.layers import Flatten
from tensorflow.keras.preprocessing.image import load_img, img_to_array
from tensorflow.keras.applications.vgg16 import preprocess_input
from sklearn.metrics.pairwise import cosine_similarity
from pathlib import Path
from flask_cors import CORS
import concurrent.futures
from flask import send_from_directory
from flask import send_file


# INITIALIZATION
app = Flask(__name__)

CORS(app, resources={r"/*": {"origins": "*"}})

# Constants
UPLOAD_FOLDER = Path('uploads')
FEATURE_CACHE = Path('feature_cache/train_features.npz')
ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg'}
MAX_WORKERS = 4

# Ensure directories exist
UPLOAD_FOLDER.mkdir(exist_ok=True, parents=True)


# Model loading
def initialize_model():
    """Load and configure the recommendation model"""
    print("Initializing model...")
    model = load_model('model.h5')
    
    # Create feature extractor with consistent output dimension
    base_model = model.layers[0]
    feature_extractor = Model(
        inputs=base_model.input,
        outputs=Flatten()(base_model.output)
    )
    
    # Verify feature dimensions
    dummy_input = np.zeros((1, 224, 224, 3))
    assert feature_extractor.predict(dummy_input).shape[1] == 25088, \
           "Feature dimension mismatch!"
    
    return feature_extractor

feature_extractor = initialize_model()

# Feature database
def load_feature_database():
    """Load precomputed feature vectors"""
    try:
        feature_data = np.load(FEATURE_CACHE, allow_pickle=True)
        print(f"Loaded {len(feature_data['paths'])} features from cache")
        return feature_data['features'], feature_data['paths']
    except Exception as e:
        print(f"Failed to load features: {str(e)}")
        raise

train_features, train_paths = load_feature_database()

# Utilities
def allowed_file(filename):
    """Validate file extension"""
    return '.' in filename and \
           filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

def process_image(filepath):
    """Async image processing pipeline"""
    try:
        img = load_img(filepath, target_size=(224, 224))
        img_array = img_to_array(img)
        return preprocess_input(img_array)
    except Exception as e:
        print(f" Image processing failed: {str(e)}")
        raise


# Endpoints
@app.route('/recommend', methods=['POST', 'OPTIONS'])
def recommend():
    """Handle image recommendations with CORS support"""
    if request.method == 'OPTIONS':
        return _build_cors_preflight_response()
    
    # Validate upload
    if 'file' not in request.files:
        return jsonify({"error": "No file provided"}), 400
    
    file = request.files['file']
    if not file or file.filename == '':
        return jsonify({"error": "Empty filename"}), 400
    
    if not allowed_file(file.filename):
        return jsonify({"error": f"Only {ALLOWED_EXTENSIONS} allowed"}), 415

    try:
        # Process image
        filename = secure_filename(file.filename)
        filepath = UPLOAD_FOLDER / filename
        file.save(filepath)
        
        with concurrent.futures.ThreadPoolExecutor(max_workers=MAX_WORKERS) as executor:
            # Async processing pipeline
            img_array = executor.submit(process_image, filepath).result()
            img_batch = np.expand_dims(img_array, axis=0)
            
            # Feature extraction and similarity search
            query_feature = executor.submit(
                feature_extractor.predict, 
                img_batch
            ).result()
            
            similarities = executor.submit(
                cosine_similarity,
                query_feature,
                train_features
            ).result()[0]
        
        # Get top 3 matches
        top_indices = np.argsort(similarities)[-3:][::-1]
        
        # Format response
        results = [{
            "image_path": str(train_paths[idx]).replace('\\', '/'),
            "similarity": float(similarities[idx]),
            "position": i+1
        } for i, idx in enumerate(top_indices)]
        
        return jsonify({"recommendations": results})
    
    except Exception as e:
        return jsonify({"error": f"Processing failed: {str(e)}"}), 500
    
    finally:
        # Cleanup
        if 'filepath' in locals() and filepath.exists():
            filepath.unlink()

def _build_cors_preflight_response():
    """Handle CORS preflight requests"""
    response = jsonify({"message": "Preflight OK"})
    response.headers.add("Access-Control-Allow-Origin", 
                       os.getenv('CORS_ORIGINS', 'http://localhost:3000'))
    response.headers.add("Access-Control-Allow-Headers", "Content-Type")
    response.headers.add("Access-Control-Allow-Methods", "POST")
    return response

@app.route('/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        "status": "healthy",
        "feature_dim": train_features.shape[1],
        "num_products": len(train_paths)
    })

@app.route('/dataset/<path:subpath>')
def serve_dataset(subpath):
    dataset_dir = Path("dataset").resolve()
    image_path = dataset_dir / subpath
    if image_path.exists():
        return send_file(image_path)
    return jsonify({"error": "Image not found"}), 404

# Start Server
if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, threaded=True)