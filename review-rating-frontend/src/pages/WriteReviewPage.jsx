import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const DEFAULT_PLACEHOLDER = `Share your experience with the product...`;

const WriteReviewPage = () => {
  const navigate = useNavigate();
  const [rating, setRating] = useState(0); 
  const [text, setText] = useState("");
  const [title, setTitle] = useState("");
  const [name, setName] = useState("");

  const handleSubmit = async () => {
    if (!text.trim() || !title.trim() || !name.trim()) {
      alert("Please fill out title, review, and your public name.");
      return;
    }

    let predictedRating = 0;

    try {
      const response = await fetch("http://127.0.0.1:8000/reviews/predict/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ review: text }),
      });

      const data = await response.json();

      // 🔥🔥 SHOW BACKEND VALIDATION ERRORS
      if (!response.ok) {
        alert(data.error || "Invalid review. Please enter a meaningful review.");
        return;
      }

      predictedRating = data.predicted_rating;
      setRating(predictedRating);

    } catch (error) {
      console.error("Prediction Error:", error);
      alert("Prediction failed. Check backend server.");
      return;
    }

    const newReview = {
      id: Date.now(),
      rating: predictedRating,
      text: text.trim(),
      title: title.trim(),
      name: name.trim(),
      date: new Date().toLocaleDateString(),
    };

    const existing = JSON.parse(localStorage.getItem("reviews")) || [];
    existing.unshift(newReview);
    localStorage.setItem("reviews", JSON.stringify(existing));

    navigate("/");
  };

  return (
    <div className="form-page">
      <div className="form-card">
        <h2>How was the review?</h2>

        {rating > 0 && (
          <p style={{ fontSize: "18px", marginBottom: "10px" }}>
            AI Predicted Rating: <strong>{rating} ★</strong>
          </p>
        )}

        <label className="label">Write a review</label>
        <textarea
          placeholder={DEFAULT_PLACEHOLDER}
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <label className="label">Title your review (required)</label>
        <input
          type="text"
          placeholder="Summary (e.g., 'bad' or 'not bad')"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <label className="label">What's your public name? (required)</label>
        <input
          type="text"
          placeholder="Your public name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <div className="form-actions">
          <button className="primary-btn" onClick={handleSubmit}>
            Submit
          </button>
        </div>
      </div>
    </div>
  );
};

export default WriteReviewPage;
