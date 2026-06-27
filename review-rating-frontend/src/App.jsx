import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ReviewsListPage from "./pages/ReviewsListPage";
import WriteReviewPage from "./pages/WriteReviewPage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<ReviewsListPage />} />
        <Route path="/write-review" element={<WriteReviewPage />} />
      </Routes>
    </Router>
  );
}

export default App;
