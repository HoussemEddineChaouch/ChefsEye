<h1 align="center">Chef'sEye – AI-Based Food Recommendation System</h1>

<p align="center">   <img src="frontend/src/assets/Chef%E2%80%99sEye%20Orbital%20Cloche%20Logo.png" alt="Chef'sEye Logo" width="300" /> </p>

<p align="center">   <img src="https://img.shields.io/badge/Python-3.11-blue?logo=python&logoColor=white" alt="Python" />   <img src="https://img.shields.io/badge/Flask-2.3-black?logo=flask&logoColor=white" alt="Flask" />   <img src="https://img.shields.io/badge/TensorFlow-2-orange?logo=tensorflow&logoColor=white" alt="TensorFlow" />   <img src="https://img.shields.io/badge/Keras-2.13-red?logo=keras&logoColor=white" alt="Keras" />   <img src="https://img.shields.io/badge/NumPy-1.25-013243?logo=numpy&logoColor=white" alt="NumPy" />   <img src="https://img.shields.io/badge/Scikit--learn-2.2-F7931E?logo=scikit--learn&logoColor=white" alt="Scikit-learn" />   <img src="https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black" alt="React" />   <img src="https://img.shields.io/badge/License-MIT-green.svg" alt="License" /> </p>

<p align="center">
  <strong>AI-powered food recognition and personalized meal discovery.</strong>
</p>

<p align="center">
  Chef'sEye is an <strong>AI-powered food recommendation system</strong> that uses <strong>computer vision</strong> and <strong>transfer learning</strong> to identify dishes from uploaded images and suggest similar meals. It combines deep learning (TensorFlow/Keras) with a Flask backend and a simple frontend for seamless interaction.
</p>

---

## Features

- Upload a food image
- Predict dish type using a pre-trained CNN (transfer learning) - VGG16
- Recommend similar dishes based on extracted features
- Web interface built with Flask + frontend
- Model trained on food dataset, cached for faster inference

---

## Project Structure

```bash
├── dataset/                    # Food dataset (not included, see instructions below)
├── feature_cache/              # Cached features (auto-generated)
│ ├── evaluation_results.json   # Rebuilt when you run evaluate_model.py
│ └── train_features.npz        # Recomputed when you retrain the model.
├── frontend/                   # Frontend web app
├── uploads/                    # Uploaded images (runtime only by user)
├── venv/                       # Virtual environment
├── .env                        # Environment variables
├── .gitignore
├── app.py                      # Flask app entrypoint
├── evaluate_model.py           # Model evaluation script
├── train_model.py              # Model training script
├── model.h5                    # Trained model (regenerated during training)
├── requirements.txt            # Python dependencies
└── README.md
```

## Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/HoussemEddineChaouch/ChefsEye.git
cd chefs-eye
```

### 2. Create a virtual environment

```bash
python -m venv venv
source venv/bin/activate   # On Linux/Mac
venv\Scripts\activate      # On Windows
```

### 3. Activate it

```bash
source venv/bin/activate   # Linux/Mac
venv\Scripts\activate      # Windows
```

### 4. Install dependencies

```bash
pip install -r requirements.txt
```

### 5. Model Training

```bash
python train_model.py
```

The trained model will be saved as model.h5.

### 6. Model Evaluation

```bash
python evaluate_model.py
```

Results are stored in feature_cache/evaluation_results.json.

### 7. Run the Flask app

```bash
python app.py
```

### 9. Install dependencies & Run the React app

```bash
cd frontend
npm install
npm start
```

## Dataset

- Due to size, the dataset is not included in this repo.
- You can use [Food Image Classification Dataset](https://www.kaggle.com/datasets/harishkumardatalab/food-image-classification-dataset) Dataset or your own dataset.
- Place train/test datasets inside dataset/ before training.

## Tech Stack

- Backend: Flask, TensorFlow, Keras
- Frontend: Flask templates / React (optional)
- ML: Transfer Learning, Feature Extraction
- Utilities: NumPy, Scikit-learn, Matplotlib

## Future Improvements

- Deploy on cloud (Heroku / AWS / GCP)
- Add nutrition prediction
- Multi-language support
- Mobile app integration
- UI/UX enhancements

## Contributing

We welcome contributions from anyone! Whether it's fixing bugs, improving features, or enhancing documentation, your help is appreciated.

## Feedback

If you have any feedback, please reach out to me at chaouch.eddinehoussem@gmail.com

## License

MIT License © 2025 — Chaouch Houssem Eddine
