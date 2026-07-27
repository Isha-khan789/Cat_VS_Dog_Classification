from flask import Flask, request, jsonify
from flask_cors import CORS
import tensorflow as tf
import numpy as np
from PIL import Image

app = Flask(__name__)
CORS(app)

model = tf.keras.models.load_model("cat_dog_classifier.keras")

@app.route("/")
def home():
    return "Cat vs Dog API is running..."

@app.route("/predict", methods=["POST"])
def predict():
    file = request.files["file"]

    image = Image.open(file).convert("RGB")
    image = image.resize((224, 224))
    image = np.array(image)
    image = image.astype("float32") / 255.0
    image = np.expand_dims(image, axis=0)

    prediction = model.predict(image)
    score = prediction[0][0]

    if score > 0.5:
        result = "Dog"
        confidence = score * 100
    else:
        result = "Cat"
        confidence = (1 - score) * 100

    return jsonify({
        "prediction": result,
        "confidence": round(confidence, 2)
    })

if __name__ == "__main__":
    app.run(debug=True)