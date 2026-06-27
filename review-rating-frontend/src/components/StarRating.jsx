import React from "react";

/**
 * StarRating: display static stars (filled according to rating)
 * props:
 * - rating: number 0-5
 * - size: "sm" | "md" | "lg" (optional)
 */
const StarRating = ({ rating = 0, size = "md" }) => {
  const sizeClass = size === "lg" ? "star-lg" : size === "sm" ? "star-sm" : "star-md";
  return (
    <div className={`star-rating ${sizeClass}`}>
      {[1,2,3,4,5].map((s) => (
        <span key={s} className={s <= rating ? "star filled" : "star"}>
          ★
        </span>
      ))}
    </div>
  );
};

export default StarRating;
