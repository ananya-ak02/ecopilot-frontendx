import React, { useState } from "react";
import axios from "axios";

export default function Dashboard() {
  const [text, setText] = useState("");
  const [score, setScore] = useState(null);

  const handleSubmit = async () => {
    const res = await axios.post("https://ecopilot-backendx.onrender.com/ecoscore", { text });
    setScore(res.data.score);
  };

  return (
    <div className="p-8">
      <h2 className="text-2xl mb-4">AI EcoScore Checker</h2>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="w-full p-2 border rounded"
        placeholder="Enter product description..."
      />
      <button onClick={handleSubmit} className="mt-4 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
        Get EcoScore
      </button>
      {score !== null && (
        <div className="mt-4 p-4 border rounded bg-white">
          <h3 className="text-xl">EcoScore: {score}</h3>
        </div>
      )}
    </div>
  );
}
