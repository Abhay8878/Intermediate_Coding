import React, { useState } from "react";
import RatingStars from "./RatingStars";

const services = ["Room Service", "Food Delivery", "Reception", "Cleaning", "Other"];

const FeedbackForm = ({ onSubmit }) => {
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(5);
  const [service, setService] = useState(services[0]);

  const submitHandler = async (e) => {
    e.preventDefault();

    await fetch("http://localhost:5000/api/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, comment, rating, service }),
    });

    setName("");
    setComment("");
    setRating(5);
    setService(services[0]);
    onSubmit();
  };

  return (
    <form className="card" onSubmit={submitHandler}>
      <h3>Add Feedback</h3>

      <input
        type="text"
        placeholder="Your Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <textarea
        placeholder="Your feedback"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        required
      />

      <select value={service} onChange={(e) => setService(e.target.value)}>
        {services.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>

      <RatingStars rating={rating} setRating={setRating} />

      <button type="submit">Submit</button>
    </form>
  );
};

export default FeedbackForm;
