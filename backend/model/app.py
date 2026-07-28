from flask import Flask, request, jsonify
from flask_cors import CORS
import tensorflow as tf
import numpy as np
from PIL import Image
from tensorflow.keras.applications.mobilenet_v2 import preprocess_input

app = Flask(__name__)
CORS(app)

# Load trained model
model = tf.keras.models.load_model("cat_dog_classifier.keras")


@app.route("/")
def home():
    return "Cat vs Dog API is running..."


@app.route("/predict", methods=["POST"])
def predict():

    # Check if image exists
    if "image" not in request.files:
        return jsonify({"error": "No image uploaded"}), 400

    file = request.files["image"]

    try:
        # Open image
        image = Image.open(file).convert("RGB")

        # Resize to model input size
        image = image.resize((224, 224))

        # Convert to NumPy
        image = np.array(image).astype("float32")

        # MobileNetV2 preprocessing
        image = preprocess_input(image)

        # Add batch dimension
        image = np.expand_dims(image, axis=0)

        # Predict
        prediction = model.predict(image, verbose=0)
        score = float(prediction[0][0])

        print("=" * 50)
        print("Raw Prediction:", score)
        print("=" * 50)

        if score >= 0.5:
            result = "Dog"
            confidence = score * 100
        else:
            result = "Cat"
            confidence = (1 - score) * 100

        return jsonify({
            "prediction": result,
            "confidence": round(confidence, 2),
            "score": score
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500


if __name__ == "__main__":
    app.run(debug=True)