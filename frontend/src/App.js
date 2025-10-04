// src/App.js
import React, { useState } from "react";
import "./App.css";
import FileUpload from "./components/FileUpload";
import Summary from "./components/Summary";
import Flashcards from "./components/Flashcards";

function App() {
  const [extractedText, setExtractedText] = useState("");

  return (
    <div className="app-container">
      <h1>StudyMate</h1>

      {/* File Upload Section */}
      <FileUpload setExtractedText={setExtractedText} />

      {/* Only show these after file text is extracted */}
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
