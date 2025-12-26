import React from "react";

const FeedbackList = ({ feedbacks }) => {
  return (
    <div className="grid">
      {feedbacks.map(f => (
        <div className="card" key={f.id}>
          <h4>{f.name}</h4>
          <p>{f.comment}</p>
          <strong>⭐ {f.rating}</strong>
        </div>
      ))}
    </div>
  );
};

export default FeedbackList;
