# Sentiment Analysis System

## Overview

The Sentiment Analysis System is a full-stack web application that analyzes customer reviews and predicts their sentiment using Deep Learning. Users can submit text reviews through a React frontend, and the Django REST API processes the input using a trained TensorFlow model to classify the sentiment.

The project demonstrates an end-to-end Machine Learning workflow, including data preprocessing, model training, API development, and frontend integration.

---

## Features

- User-friendly React interface
- Django REST Framework backend
- Real-time sentiment prediction
- Deep Learning model using TensorFlow
- Text preprocessing using NLTK
- REST API integration
- Responsive user interface
- Clean project architecture
- Easy deployment

---

## Tech Stack

### Frontend
- React.js

### Backend
- Django
- Django REST Framework

### Machine Learning
- TensorFlow
- Scikit-learn
- NumPy
- Pandas
- NLTK
- Joblib

---

## Project Structure

```
sentiment-analysis-system/
│
├── backend/
│   ├── backend/
│   ├── reviews/
│   ├── manage.py
│   ├── requirements.txt
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│
├── models/
│   ├── sentiment_model.keras
│   ├── tokenizer.pkl
│
├── requirements.txt
│
└── README.md

```
I add models in outside file but bit alo in revies/DL_model
---

## Machine Learning Workflow

1. Load dataset
2. Data Cleaning
3. Remove punctuation
4. Convert text to lowercase
5. Remove stopwords using NLTK
6. Tokenization
7. Text preprocessing
8. Train TensorFlow model
9. Save trained model
10. Save tokenizer using Joblib
11. Build REST API
12. Integrate React frontend

---

## Installation

### Clone Repository

```bash
git clone <repository-url>
cd AutomatedReviewRatingSystem
```

---

## Backend Setup

Create Virtual Environment

```bash
python -m venv .venv
```

Activate Environment

Windows

```bash
.venv\Scripts\activate
```

Linux/Mac

```bash
source .venv/bin/activate
```

Install Dependencies

```bash
pip install -r requirements.txt
```

Run Database Migrations

```bash
python manage.py migrate
```

Start Backend

```bash
python manage.py runserver
```

Backend URL

```
http://127.0.0.1:8000/
```

---

## Frontend Setup

Navigate to frontend

```bash
cd frontend
```

Install Packages

```bash
npm install
```

Start React

```bash
npm start
```

Frontend URL

```
http://localhost:3000/
```

---

## Required Python Packages

```
Django
djangorestframework
numpy
pandas
scikit-learn
tensorflow
joblib
nltk
```

Install

```bash
pip install Django djangorestframework numpy pandas scikit-learn tensorflow joblib nltk
```

---

## Install NLTK Resources

```python
import nltk

nltk.download('punkt')
nltk.download('stopwords')
nltk.download('wordnet')
```


---

## Model Information

Algorithm

- Deep Neural Network

Framework

- TensorFlow

Preprocessing

- Lowercase conversion
- Remove punctuation
- Remove stopwords
- Tokenization
- Sequence padding

---

## Future Improvements

- User Authentication
- Sentiment History
- Dashboard Analytics
- Multiple Language Support
- Model Retraining
- Docker Deployment
- Cloud Deployment

---





