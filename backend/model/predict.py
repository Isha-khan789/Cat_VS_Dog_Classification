import tensorflow as tf
import numpy as np
from PIL import Image
from tensorflow.keras.applications.mobilenet_v2 import preprocess_input

# Load model
model = tf.keras.models.load_model("cat_dog_classifier.keras")

# Image path
image_path = "../test_images/test.jpg"

# Read image
image = Image.open(image_path).convert("RGB")
image = image.resize((224, 224))

# Convert to array
image = np.array(image).astype("float32")

# Preprocess for MobileNetV2
image = preprocess_input(image)

# Add batch dimension
image = np.expand_dims(image, axis=0)

# Predict
prediction = model.predict(image)
score = prediction[0][0]

print("Raw Prediction:", score)

if score >= 0.5:
    print(f"Prediction: Dog ({score * 100:.2f}%)")
else:
    print(f"Prediction: Cat ({(1 - score) * 100:.2f}%)")