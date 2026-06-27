import React, { useMemo, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import StarRating from "../components/StarRating";
import RatingBar from "../components/RatingBar";
import Avatar from "../components/Avatar";

/* Mock reviews to show when there is no stored data */
const MOCK_REVIEWS = [
  {
    id: 1,
    name: "Akhil",
    rating: 1,
    title: "bad",
    text: "I have had my 1709s for 4 months now and boy was it a waste of money! ...",
    date: "11/13/2025",
  },
  {
    id: 2,
    name: "Rohit",
    rating: 2,
    title: "bad",
    text: "The motorola s10 is a poor, below par, ...",
    date: "11/12/2025",
  },
  {
    id: 3,
    name: "Sinan",
    rating: 4,
    title: "not bad",
    text: "Phone good enough heating issue always big headache ...",
    date: "11/11/2025",
  },
];

const ReviewsListPage = () => {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("reviews"));
    if (saved && saved.length > 0) {
      setReviews(saved);
    } else {
      // Preload mock reviews
      localStorage.setItem("reviews", JSON.stringify(MOCK_REVIEWS));
      setReviews(MOCK_REVIEWS);
    }
  }, []);

  // derived values
  const total = reviews.length;
  const average = useMemo(() => {
    if (total === 0) return 0;
    const sum = reviews.reduce((s, r) => s + (r.rating || 0), 0);
    return +(sum / total).toFixed(1);
  }, [reviews, total]);

  const counts = useMemo(() => {
    const c = [0,0,0,0,0,0]; // index by rating
    reviews.forEach(r => (c[r.rating] = (c[r.rating] || 0) + 1));
    return c;
  }, [reviews]);

  // Helpful / report are UI-only here
  const handleHelpful = (id) => {
    alert("Thanks — helpful noted (UI-only).");
  };
  const handleReport = (id) => {
    alert("Reported (UI-only).");
  };

  return (
    <div className="page-wrap">
      <div className="container">
        {/* LEFT SUMMARY */}
        <aside className="left-summary card">
          <div className="summary-top">
            <h3 className="muted">Customer reviews</h3>
            <div className="avg-wrap">
              <div className="avg-number">{average}</div>
              <div className="avg-stars">
                <StarRating rating={Math.round(average)} size="md" />
                <div className="global-text">{total} global ratings</div>
              </div>
            </div>
          </div>

          <div className="bars">
            <RatingBar star={5} count={counts[5] || 0} total={total} />
            <RatingBar star={4} count={counts[4] || 0} total={total} />
            <RatingBar star={3} count={counts[3] || 0} total={total} />
            <RatingBar star={2} count={counts[2] || 0} total={total} />
            <RatingBar star={1} count={counts[1] || 0} total={total} />
          </div>

          <div className="review-product">
            <h4>Review this product</h4>
            <p className="muted">Share your thoughts with other customers</p>
            <Link to="/write-review">
              <button className="primary-btn">Write a product review</button>
            </Link>
          </div>
        </aside>

        {/* RIGHT LATEST REVIEWS */}
        <main className="right-latest">
          <h3>Latest Reviews</h3>
          {reviews.map((r) => (
            <article className="review-card" key={r.id}>
              <div className="review-head">
                <div className="review-left">
                  <Avatar name={r.name} />
                  <div className="review-meta">
                    <div className="name-rating">
                      <strong className="reviewer-name">{r.name}</strong>
                      <StarRating rating={r.rating} size="sm" />
                    </div>
                    <div className="title-date">
                      <span className="review-title">{r.title}</span>
                      <span className="review-date">Reviewed on {r.date}</span>
                    </div>
                  </div>
                </div>
              </div>

              <p className="review-text">{r.text}</p>

              <div className="review-actions">
                <button className="link-btn" onClick={() => handleHelpful(r.id)}>Helpful</button>
                <button className="link-btn" onClick={() => handleReport(r.id)}>Report</button>
              </div>
            </article>
          ))}
        </main>
      </div>
    </div>
  );
};

export default ReviewsListPage;
