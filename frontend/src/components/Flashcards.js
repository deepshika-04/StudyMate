// src/components/Flashcards.js
import React, { useState } from "react";
import axios from "axios";

function Flashcards({ extractedText }) {
  const [flashcards, setFlashcards] = useState("");

  const handleFlashcards = async () => {
    try {
      const res = await axios.post("http://127.0.0.1:5000/flashcards", {
        text: extractedText,
      });
      setFlashcards(res.data.flashcards);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h2>Flashcards</h2>
      <button onClick={handleFlashcards}>Generate Flashcards</button>
      <pre>{flashcards}</pre>
    </div>
  );
}

export default Flashcards;
