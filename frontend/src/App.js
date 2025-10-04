// src/App.js
import React, { useState } from "react";
import FileUpload from "./components/FileUpload";
import Summary from "./components/Summary";
import Flashcards from "./components/Flashcards";

function App() {
  const [extractedText, setExtractedText] = useState("");

  return (
    <div className="App">
      <h1>StudyMate 📘</h1>
      <FileUpload setExtractedText={setExtractedText} />
      {extractedText && (
        <>
          <Summary extractedText={extractedText} />
          <Flashcards extractedText={extractedText} />
        </>
      )}
    </div>
  );
}

export default App;
