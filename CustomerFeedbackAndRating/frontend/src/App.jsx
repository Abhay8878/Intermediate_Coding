import React, { useEffect, useRef, useState } from "react";
import FeedbackForm from "./components/FeedbackForm";
import FeedbackList from "./components/FeedbackList";
import './App.css'

function App() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [averageRatings, setAverageRatings] = useState({});
  const [loading, setLoading] = useState(true);
  const hasFetched = useRef(false);

  const fetchFeedbacks = async () => {
    try {
      setLoading(true);
      const res = await fetch("http://localhost:5000/api/feedback");
      const data = await res.json();
      setFeedbacks(data.feedbacks || []);
      setAverageRatings(data.averageRatings || {});
    } catch (error) {
      console.error("Failed to fetch feedbacks:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!hasFetched.current) {
      hasFetched.current = true;
      fetchFeedbacks();
    }
  }, []);

  return (
    <div className="container">
      <h1>Customer Feedback</h1>

      {loading ? (
        <p>Loading feedbacks...</p>
      ) : (
        <>
          <div className="avg">
            {Object.entries(averageRatings || {}).length > 0 ? (
              Object.entries(averageRatings).map(([service, avg]) => (
                <span key={service}>
                  {service}: ⭐ {avg} &nbsp;&nbsp;
                </span>
              ))
            ) : (
              "No ratings yet"
            )}
          </div>

          <FeedbackForm onSubmit={fetchFeedbacks} />

          {feedbacks.length > 0 ? (
            <FeedbackList feedbacks={feedbacks} />
          ) : (
            <p>No feedback submitted yet.</p>
          )}
        </>
      )}
    </div>
  );
}

export default App;
