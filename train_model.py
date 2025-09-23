import os
import numpy as np
import matplotlib.pyplot as plt
from sklearn.metrics.pairwise import cosine_similarity
from sklearn.metrics import precision_score, recall_score
from tensorflow.keras.preprocessing.image import ImageDataGenerator, load_img, img_to_array
from tensorflow.keras.applications.vgg16 import VGG16, preprocess_input
from tensorflow.keras.models import Model, Sequential
from tensorflow.keras.layers import Dense, Flatten, Dropout
from tensorflow.keras.optimizers import Adam
from tensorflow.keras.callbacks import EarlyStopping

# 1. Global Parameters
IMG_SIZE = (224, 224)
BATCH_SIZE = 32
EPOCHS = 20  
LEARNING_RATE = 0.0001
TRAIN_DIR = 'dataset/train'
TEST_DIR = 'dataset/test'

# 2. Data Preparation with Augmentation for Training
train_datagen = ImageDataGenerator(
    preprocessing_function=preprocess_input,
    rotation_range=20,
    width_shift_range=0.2,
    height_shift_range=0.2,
    shear_range=0.2,
    zoom_range=0.2,
    horizontal_flip=True
)

test_datagen = ImageDataGenerator(preprocessing_function=preprocess_input)

train_generator = train_datagen.flow_from_directory(
    TRAIN_DIR,
    target_size=IMG_SIZE,
    batch_size=BATCH_SIZE,
    class_mode='categorical'
)

test_generator = test_datagen.flow_from_directory(
    TEST_DIR,
    target_size=IMG_SIZE,
    batch_size=BATCH_SIZE,
    class_mode='categorical'
)

# 3. Load Pre-trained VGG16 Model (without top layer)
base_model = VGG16(weights='imagenet', include_top=False, input_shape=(224, 224, 3))

# Freeze all layers in the base model
for layer in base_model.layers:
    layer.trainable = False

# 4. Add Custom Classification Head
model = Sequential([
    base_model,
    Flatten(),
    Dense(256, activation='relu'),
    Dropout(0.5),  # Helps prevent overfitting
    Dense(train_generator.num_classes, activation='softmax')
])

# 5. Compile Model
model.compile(
    optimizer=Adam(learning_rate=LEARNING_RATE),
    loss='categorical_crossentropy',
    metrics=['accuracy']
)

model.summary()

# 6. Early Stopping Callback
early_stop = EarlyStopping(
    monitor='val_loss',
    patience=3,
    restore_best_weights=True
)

# 7. Train the Model
history = model.fit(
    train_generator,
    epochs=EPOCHS,
    validation_data=test_generator,
    callbacks=[early_stop]
)

# 8. (Optional) Fine-Tune Last Few Layers
# Unfreeze the last 4 convolutional layers
for layer in base_model.layers[-4:]:
    layer.trainable = True

# Re-compile after unfreezing
model.compile(
    optimizer=Adam(learning_rate=LEARNING_RATE / 10), 
    loss='categorical_crossentropy',
    metrics=['accuracy']
)

# Continue Training with fine-tuning
history_finetune = model.fit(
    train_generator,
    epochs=5,
    validation_data=test_generator,
    callbacks=[early_stop]
)

# 9. Feature Extraction Model (for recommendations)
feature_extractor = Model(inputs=base_model.input, outputs=Flatten()(base_model.output))

def extract_features(directory):
    features, labels, image_paths = [], [], []

    for label in os.listdir(directory):
        subdir = os.path.join(directory, label)
        for img_name in os.listdir(subdir):
            img_path = os.path.join(subdir, img_name)
            img = load_img(img_path, target_size=IMG_SIZE)
            img_array = img_to_array(img)
            img_array = preprocess_input(img_array)
            img_array = np.expand_dims(img_array, axis=0)
            feature = feature_extractor.predict(img_array, verbose=0)[0]
            features.append(feature)
            labels.append(label)
            image_paths.append(img_path)
    
    return np.array(features), labels, image_paths

# Extract features for training images
train_features, train_labels, train_paths = extract_features(TRAIN_DIR)

# 10. Recommendation Function
def recommend_product(query_img_path, top_n=3):
    img = load_img(query_img_path, target_size=IMG_SIZE)
    img_array = preprocess_input(img_to_array(img))
    img_array = np.expand_dims(img_array, axis=0)
    query_feature = feature_extractor.predict(img_array, verbose=0)

    similarities = cosine_similarity(query_feature, train_features)[0]
    top_indices = np.argsort(similarities)[::-1][:top_n]

    print("Top Recommendations:")
    for i in top_indices:
        print(f"Product: {train_labels[i]}, Similarity: {similarities[i]:.4f}")
        img = load_img(train_paths[i], target_size=(150, 150))
        plt.imshow(img)
        plt.axis('off')
        plt.show()

# 11. Evaluate Recommendation Precision and Recall
def evaluate_recommendations():
    y_true, y_pred = [], []

    for label in os.listdir(TEST_DIR):
        test_images = os.listdir(os.path.join(TEST_DIR, label))
        for img_name in test_images:
            img_path = os.path.join(TEST_DIR, label, img_name)
            img = load_img(img_path, target_size=IMG_SIZE)
            img_array = preprocess_input(img_to_array(img))
            img_array = np.expand_dims(img_array, axis=0)
            query_feature = feature_extractor.predict(img_array, verbose=0)
            similarities = cosine_similarity(query_feature, train_features)[0]
            top_index = np.argmax(similarities)
            predicted_label = train_labels[top_index]

            y_true.append(label)
            y_pred.append(predicted_label)

    print("Precision:", precision_score(y_true, y_pred, average='macro'))
    print("Recall:", recall_score(y_true, y_pred, average='macro'))

# 12. Save the Model
model.save('model.h5')
print("Model saved to 'model.h5'")


# Run Everything
if __name__ == "__main__":
    test_image = "dataset/test/apple_pie/157083_fe8b619fe3f741a0acf0709f6edd5e79.jpg"
    recommend_product(test_image)
    evaluate_recommendations()
