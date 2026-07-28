import os
import tensorflow as tf

dataset_path = "./PetImages"

for folder in ["Cat", "Dog"]:
    folder_path = os.path.join(dataset_path, folder)

    for filename in os.listdir(folder_path):
        filepath = os.path.join(folder_path, filename)

        try:
            image = tf.io.read_file(filepath)
            tf.image.decode_image(image, channels=3)
        except Exception as e:
            print(f"Bad image: {filepath}")
            print(f"Error: {e}\n")