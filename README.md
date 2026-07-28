#  Cat vs Dog Classification using CNN

A full-stack AI application that classifies uploaded images as either **Cat** or **Dog** using a Convolutional Neural Network (CNN) built with TensorFlow/Keras. The project includes a Flask backend API for prediction and a React frontend for an interactive user interface.

---

##  Features

-  Classifies images as **Cat** or **Dog**
-  Upload images through a React web application
-  Deep Learning model built using TensorFlow/Keras
-  Flask REST API for real-time predictions
-  Responsive frontend built with React and CSS
-  Fast and accurate image inference

---

## Tech Stack

### Frontend
- React.js
- Axios
- CSS

### Backend
- Python
- Flask
- Flask-CORS
- TensorFlow
- Keras
- NumPy
- Pillow

---

##  Project Structure

```
Cat_VS_Dog_Classification/
│
├── backend/
│   ├── app.py
│   ├── requirements.txt
│   ├── uploads/
│   ├── model/
│   │   ├── train.py
│   │   ├── predict.py
│   │   ├── cat_dog_classifier.keras
│   │   └── dataset/
│   │
│   └── ...
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── .gitignore
└── README.md
```

---

##  Model Overview

The model is a **Convolutional Neural Network (CNN)** trained to distinguish between cats and dogs.

### Image Preprocessing

- Resize images
- Convert images to RGB
- Normalize pixel values
- Convert images into tensors

### CNN Architecture

- Convolutional Layers
- ReLU Activation
- MaxPooling Layers
- Flatten Layer
- Dense Layers
- Sigmoid Output Layer

---

##  Dataset

This project uses the **Dogs vs Cats** image dataset.

Dataset contains images of:

-  Cats
-  Dogs

> **Note:** The dataset is not included in this repository due to its large size.

---

##  Installation

### 1. Clone the repository

```bash
git clone https://github.com/your-username/Cat_VS_Dog_Classification.git
cd Cat_VS_Dog_Classification
```

---

### 2. Backend Setup

Create a virtual environment:

```bash
python -m venv tf_venv
```

Activate it:

**Windows**

```bash
tf_venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r backend/requirements.txt
```

Run the Flask server:

```bash
cd backend
python app.py
```

Backend will start on:

```
http://127.0.0.1:5000
```

---

### 3. Frontend Setup

Navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the React application:

```bash
npm run dev
```

---

##  How It Works

1. Open the React application.
2. Upload an image.
3. The image is sent to the Flask backend.
4. The CNN model processes the image.
5. The predicted class (Cat or Dog) is returned.
6. The result is displayed on the screen.

---

##  Future Improvements

- Transfer Learning (MobileNetV2 / ResNet50)
- Confidence Score Display
- Drag & Drop Image Upload
- Batch Image Prediction
- Docker Deployment
- Cloud Deployment (Render, Railway, AWS)

---

## Example Prediction

| Uploaded Image | Prediction |
|----------------|------------|
| Cat Image |  Cat |
| Dog Image |  Dog |

---

##  Libraries Used

- TensorFlow
- Keras
- NumPy
- Pillow
- Flask
- Flask-CORS
- React
- Axios

---

##  Learning Outcomes

Through this project, I learned:

- Deep Learning fundamentals
- Convolutional Neural Networks (CNN)
- Image preprocessing
- Model training and evaluation
- TensorFlow and Keras
- Flask REST API development
- React frontend integration
- Git and GitHub project management

---

## Author

**Isha**

Computer Science Student | AI/ML Enthusiast

If you found this project useful, consider giving it a ⭐ on GitHub.

**Isha**

Computer Science Student | AI/ML Enthusiast

If you found this project useful, consider giving it a ⭐ on GitHub.
