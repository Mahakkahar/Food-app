import React, { useState, useEffect } from "react";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage"; 
import { createStore } from "redux";
import { Provider, useDispatch, useSelector } from "react-redux";
import "../styles/feedback.css";
import Header from "../components/Layouts/Header";

// Redux persist configuration
const persistConfig = {
  key: "feedback",
  storage,
};

// Reducer to store feedback in Redux store
const feedbackReducer = (state = { feedbackList: [] }, action) => {
  switch (action.type) {
    case "ADD_FEEDBACK":
      return { ...state, feedbackList: [...state.feedbackList, action.payload] };
    default:
      return state;
  }
};

const persistedReducer = persistReducer(persistConfig, feedbackReducer);
const store = createStore(persistedReducer);
const persistor = persistStore(store);

const FeedbackForm = () => {
  const dispatch = useDispatch();
  const { feedbackList } = useSelector((state) => state);

  const [rating, setRating] = useState(0);
  const [review, setReview] = useState("");

  const handleRatingChange = (e) => {
    setRating(parseInt(e.target.value, 10));
  };

  const handleReviewChange = (e) => {
    setReview(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (rating > 0 && review !== "") {
      const newFeedback = { rating, review, id: new Date().getTime() };
      dispatch({ type: "ADD_FEEDBACK", payload: newFeedback });
      setRating(0);
      setReview("");
      alert("Thank you for your feedback! Your review has been submitted successfully.");
    } else {
      alert("Please provide a rating and review.");
    }
  };

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <span key={i} className={`star ${i < rating ? "filled" : ""}`}>
        ★
      </span>
    ));
  };

  const getRandomUsername = () => {
    const names = ["Alice", "Bob", "Charlie", "David", "Eva"];
    return names[Math.floor(Math.random() * names.length)];
  };

  return (
    <div>
      <Header />
      <div className="feedback-container">
        <form onSubmit={handleSubmit} className="feedback-form">
          <h3>Give Your Feedback</h3>
          <div className="rating">
            <label>Rate Us:</label>
            <select value={rating} onChange={handleRatingChange}>
              <option value="0">Select Rating</option>
              {[1, 2, 3, 4, 5].map((star) => (
                <option key={star} value={star}>
                  {star} Star{star > 1 && "s"}
                </option>
              ))}
            </select>
          </div>
          <div className="review">
            <label>Write a Review:</label>
            <textarea
              value={review}
              onChange={handleReviewChange}
              placeholder="Your review..."
            ></textarea>
          </div>
          <button type="submit">Submit Feedback</button>
        </form>

        <div className="feedback-list">
          <h3>Submitted Feedback</h3>
          {feedbackList.length > 0 ? (
            feedbackList.map(({ rating, review, id }) => (
              <div key={id} className="feedback-item">
                <div className="user-info">
                  <img src="https://via.placeholder.com/30" alt="user" className="user-icon" />
                  <span className="username">{getRandomUsername()}</span>
                </div>
                <p>Rating: {renderStars(rating)}</p>
                <p>Review: {review}</p>
              </div>
            ))
          ) : (
            <p>No feedback submitted yet.</p>
          )}
        </div>
      </div>
    </div>
  );
};

const App = () => (
  <Provider store={store}>
    <FeedbackForm />
  </Provider>
);

export default App;
