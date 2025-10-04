// src/components/Summary.js
import React, { useState } from "react";
import axios from "axios";

function Summary({ extractedText }) {
  const [summary, setSummary] = useState("");

  const handleSummarize = async () => {
    try {
      const res = await axios.post("http://127.0.0.1:5000/summarize", {
        text: extractedText,
      });
      setSummary(res.data.summary);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h2>Summary</h2>
      <button onClick={handleSummarize}>Generate Summary</button>
      <p>{summary}</p>
    </div>
  );
}

export default Summary;
