import os
from PIL import Image

dataset_path = "./PetImages"
deleted = 0

for folder in ["Cat", "Dog"]:
    folder_path = os.path.join(dataset_path, folder)

    for filename in os.listdir(folder_path):
        filepath = os.path.join(folder_path, filename)

        try:
            img = Image.open(filepath)
            img.load()  # Force the entire image to be read
            img.verify()
        except Exception as e:
            print(f"Deleting: {filepath}")
            print(f"Reason: {e}\n")
            os.remove(filepath)
            deleted += 1

print(f"Deleted {deleted} corrupted images.")