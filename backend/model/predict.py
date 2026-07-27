import tensorflow as tf
import numpy as np
from PIL import Image

# Load the trained model
model = tf.keras.models.load_model("cat_dog_classifier.keras")

# Path to the test image
image_path = "../test_images/test.jpg"

# Open the image
image = Image.open(image_path).convert("RGB")

# Resize the image
image = image.resize((224, 224))

# Convert image to NumPy array
image = np.array(image)

# Normalize pixel values
image = image.astype("float32") / 255.0

# Add batch dimension
image = np.expand_dims(image, axis=0)

# Make prediction
prediction = model.predict(image)

# Get prediction score
score = prediction[0][0]

# Print raw prediction value
print("Raw Prediction:", prediction)

# Print final prediction
if score > 0.5:
    print(f"Prediction: Dog ({score * 100:.2f}% confidence)")
else:
    print(f"Prediction: Cat ({(1 - score) * 100:.2f}% confidence)")