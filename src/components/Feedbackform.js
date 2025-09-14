import { useState } from "react";

export default function FeedbackForm() {
  const [feedback, setFeedback] = useState("");

  const handleSubmit = () => {
    alert("Feedback submitted: " + feedback);
  };

  return (
    <div className="mt-4">
      <textarea
        value={feedback}
        onChange={(e) => setFeedback(e.target.value)}
        placeholder="Share your feedback..."
        className="w-full p-2 border rounded-lg"
      />
      <button
        onClick={handleSubmit}
        className="mt-2 bg-blue-600 text-white px-4 py-2 rounded-lg"
      >
        Submit
      </button>
    </div>
  );
}
