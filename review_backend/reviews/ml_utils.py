import tensorflow as tf
import pickle
import numpy as np
import re
from tensorflow.keras.preprocessing.sequence import pad_sequences

# ---------- MODEL PATHS ----------
MODEL_PATH = "reviews/DL_models/bilstm_review_rating_model.h5"
TOKENIZER_PATH = "reviews/DL_models/tokenizer.pkl"
ENCODER_PATH = "reviews/DL_models/label_encoder.pkl"

# ---------- LOAD MODEL ----------
model = tf.keras.models.load_model(MODEL_PATH)

# ---------- LOAD TOKENIZER ----------
with open(TOKENIZER_PATH, "rb") as f:
    tokenizer = pickle.load(f)

# ---------- LOAD LABEL ENCODER ----------
with open(ENCODER_PATH, "rb") as f:
    label_encoder = pickle.load(f)

MAX_LEN = 200



def is_valid_review(text):
    text = text.strip()

    # Only reject *completely empty* reviews
    if len(text) == 0:
        return False

    # Reject pure symbols: "@@@@!!!"
    if re.fullmatch(r'[^a-zA-Z0-9]+', text):
        return False

    return True   # don't reject real negative reviews



def clean_text(text):
    text = text.lower()

    # Remove special characters except alphabets & numbers
    text = re.sub(r"[^a-z0-9\s]", " ", text)

    # Remove extra spaces
    text = re.sub(r"\s+", " ", text).strip()

    return text



def predict_rating(review_text):

    # -------- VALIDATION ----------
    if not is_valid_review(review_text):
        return None

    # -------- CLEANING ----------
    cleaned = clean_text(review_text)

    # -------- TOKENIZE ----------
    seq = tokenizer.texts_to_sequences([cleaned])
    padded = pad_sequences(seq, maxlen=MAX_LEN)

    # -------- MODEL PREDICTION ----------
    pred = model.predict(padded)
    rating = int(np.argmax(pred) + 1)  

    return rating
