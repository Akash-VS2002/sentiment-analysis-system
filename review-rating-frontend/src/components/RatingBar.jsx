import React from "react";

/**
 * RatingBar shows a single row (e.g., "5 star" and a filled bar percentage)
 * props:
 * - star: number (1..5)
 * - count: number (how many reviews with that star)
 * - total: number (total reviews)
 */
const RatingBar = ({ star, count, total }) => {
  const pct = total === 0 ? 0 : Math.round((count / total) * 100);
  return (
    <div className="rating-bar-row">
      <div className="rating-bar-label">
        <span className="small-text">{star} star</span>
      </div>
      <div className="rating-bar-track">
        <div className="rating-bar-fill" style={{ width: `${pct}%` }} />
      </div>
      <div className="rating-bar-value">
        <span className="small-text">{pct}%</span>
      </div>
    </div>
  );
};

export default RatingBar;
