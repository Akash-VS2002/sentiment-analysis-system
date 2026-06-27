import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import StarRating from "../components/StarRating";

const ReviewFormPage = () => {
  const navigate = useNavigate();
  const [rating, setRating] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const [title, setTitle] = useState("");
  const [publicName, setPublicName] = useState("");

  const handleSubmit = () => {
    if (!rating || !reviewText || !title || !publicName) {
      alert("Please fill all fields!");
      return;
    }

    const newReview = {
      id: Date.now(),
      rating,
      text: reviewText,
      title,
      name: publicName,
      date: new Date().toLocaleDateString(),
    };

    const existing = JSON.parse(localStorage.getItem("reviews")) || [];
    existing.unshift(newReview);
    localStorage.setItem("reviews", JSON.stringify(existing));

    navigate("/");
  };

  return (
    <div className="form-container">
      <h2>How was the review?</h2>

      <div className="rating-select">
        {[1, 2, 3, 4, 5].map((star) => (
          <span
            key={star}
            className={star <= rating ? "filled-star" : "empty-star"}
            onClick={() => setRating(star)}
          >
            ★
          </span>
        ))}
      </div>

      <textarea
        placeholder="Write a review..."
        value={reviewText}
        onChange={(e) => setReviewText(e.target.value)}
      />

      <input
        type="text"
        placeholder="Title your review"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="text"
        placeholder="Your public name"
        value={publicName}
        onChange={(e) => setPublicName(e.target.value)}
      />

      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
};

export default ReviewFormPage;
