import os
import numpy as np
from sklearn.metrics import precision_score, recall_score
from tensorflow.keras.models import load_model
from tensorflow.keras.preprocessing.image import load_img, img_to_array
from tensorflow.keras.applications.vgg16 import preprocess_input
from tensorflow.keras.models import Model
from tensorflow.keras.layers import Flatten
from sklearn.metrics.pairwise import cosine_similarity
import time
import json
from tqdm import tqdm 

# CONFIGURATION 
IMG_SIZE = (224, 224)
TRAIN_DIR = 'dataset/train'
TEST_DIR = 'dataset/test'
FEATURE_CACHE_DIR = 'feature_cache'

# SETUP
os.makedirs(FEATURE_CACHE_DIR, exist_ok=True)
os.environ['TF_CPP_MIN_LOG_LEVEL'] = '2'
os.environ['TF_ENABLE_ONEDNN_OPTS'] = '0'

def print_header(title):
    """Print formatted section header"""
    print(f"\n{'='*50}")
    print(f"{' '*10}{title.upper()}")
    print(f"{'='*50}")

def create_feature_extractor(model_path='model.h5'):
    """Load model and create feature extractor with progress tracking"""
    print_header("model initialization")
    print("⚙️ Loading trained model...")
    start_time = time.time()
    
    model = load_model(model_path)
    base_model = model.layers[0]
    feature_extractor = Model(inputs=base_model.input, outputs=Flatten()(base_model.output))
    
    print(f"Model loaded in {time.time()-start_time:.2f}s")
    print(f"Feature extractor created (input: {base_model.input.shape}, output: {base_model.output.shape})")
    return feature_extractor

def extract_features(directory, feature_extractor, force_refresh=False):
    """Enhanced feature extraction with progress bars"""
    cache_file = os.path.join(FEATURE_CACHE_DIR, f"{os.path.basename(directory)}_features.npz")
    
    # Cache check
    if not force_refresh and os.path.exists(cache_file):
        print_header("feature loading")
        print(f"Loading cached features from {cache_file}")
        start_time = time.time()
        data = np.load(cache_file, allow_pickle=True)
        print(f"Loaded {len(data['labels'])} pre-computed features in {time.time()-start_time:.2f}s")
        return data['features'], data['labels'].tolist(), data['paths'].tolist()
    
    # New extraction
    print_header("feature extraction")
    print(f"Extracting features from {directory}")
    print(f"This may take several minutes for large datasets...")
    
    features, labels, paths = [], [], []
    class_counts = {}
    start_time = time.time()
    
    # Get all images first for better progress estimation
    all_images = []
    for label in sorted(os.listdir(directory)):
        label_dir = os.path.join(directory, label)
        images = [os.path.join(label_dir, img) for img in sorted(os.listdir(label_dir))]
        class_counts[label] = len(images)
        all_images.extend([(label, img) for img in images])
    
    # Process with progress bar
    for label, img_path in tqdm(all_images, desc="Extracting", unit="img"):
        try:
            img = load_img(img_path, target_size=IMG_SIZE)
            img_array = preprocess_input(img_to_array(img))
            feature = feature_extractor.predict(np.expand_dims(img_array, axis=0), verbose=0)[0]
            
            features.append(feature)
            labels.append(label)
            paths.append(img_path)
        except Exception as e:
            print(f"\n⚠️ Error processing {img_path}: {str(e)}")
            continue
    
    # Convert and save
    features = np.array(features)
    np.savez(cache_file, features=features, labels=np.array(labels), paths=np.array(paths))
    
    # Print summary
    print("\n📊 Extraction Summary:")
    for label, count in class_counts.items():
        print(f"  {label}: {count} images")
    print(f"Saved {len(features)} features to {cache_file}")
    print(f"Total extraction time: {time.time()-start_time:.2f}s")
    
    return features, labels, paths

def evaluate_recommendations(feature_extractor, train_features, train_labels):
    """Enhanced evaluation with detailed reporting"""
    print_header("model evaluation")
    print("🧪 Evaluating model performance on test set...")
    
    y_true, y_pred = [], []
    test_images = []
    
    # Prepare test samples
    for label in sorted(os.listdir(TEST_DIR)):
        test_dir = os.path.join(TEST_DIR, label)
        test_images.extend([(label, img) for img in sorted(os.listdir(test_dir))])
    
    # Process with progress bar
    for label, img_name in tqdm(test_images, desc="Evaluating", unit="img"):
        img_path = os.path.join(TEST_DIR, label, img_name)
        
        try:
            img = load_img(img_path, target_size=IMG_SIZE)
            img_array = preprocess_input(img_to_array(img))
            query_feature = feature_extractor.predict(np.expand_dims(img_array, axis=0), verbose=0)
            
            similarities = cosine_similarity(query_feature, train_features)[0]
            top_index = np.argmax(similarities)
            
            y_true.append(label)
            y_pred.append(train_labels[top_index])
        except Exception as e:
            print(f"\nError evaluating {img_path}: {str(e)}")
            continue
    
    # Calculate metrics
    precision = precision_score(y_true, y_pred, average='weighted')
    recall = recall_score(y_true, y_pred, average='weighted')
    
    # Print detailed report
    print("\nEvaluation Report:")
    print(f"  Tested {len(y_true)} images")
    print(f"  Precision: {precision:.4f} (higher is better)")
    print(f"  Recall:    {recall:.4f} (higher is better)")
    
    # Save results
    results = {
        'precision': float(precision),
        'recall': float(recall),
        'num_samples': len(y_true),
        'timestamp': time.strftime("%Y-%m-%d %H:%M:%S")
    }
    results_file = os.path.join(FEATURE_CACHE_DIR, 'evaluation_results.json')
    with open(results_file, 'w') as f:
        json.dump(results, f, indent=2)
    print(f"\nSaved results to {results_file}")
    
    return precision, recall

def main():
    total_start = time.time()
    print_header("system startup")
    print("Starting product recommendation evaluation system")
    
    try:
        # 1. Initialize feature extractor
        feature_extractor = create_feature_extractor()
        
        # 2. Load/Extract features
        train_features, train_labels, _ = extract_features(TRAIN_DIR, feature_extractor)
        
        # 3. Run evaluation
        precision, recall = evaluate_recommendations(feature_extractor, train_features, train_labels)
        
        # Final report
        print_header("evaluation complete")
        print(f"🌟 Final Metrics:")
        print(f"   Precision: {precision:.4f}")
        print(f"   Recall:    {recall:.4f}")
        print(f"\n Total execution time: {time.time()-total_start:.2f} seconds")
        
    except Exception as e:
        print("\n Error encountered:")
        print(f"   {str(e)}")
        print("\n Try checking:")
        print("   - Model file exists (model.h5)")
        print("   - Dataset directories are correct")
        print("   - Image files are not corrupted")

if __name__ == "__main__":
    main()