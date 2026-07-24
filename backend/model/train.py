import tensorflow as tf
from tensorflow import keras
from tensorflow.keras.applications import MobileNetV2
train_path="../dataset/train"
train_dataset=tf.keras.utils.image_dataset_from_directory(
    train_path,image_size=(224,224),validation_split=0.2,subset="training",batch_size=32,seed=123,shuffle=True
)
validation_dataset=tf.keras.utils.image_dataset_from_directory(
       train_path, image_size=(224,224),validation_split=0.2,subset="validation",batch_size=32,seed=123,shuffle=True


)