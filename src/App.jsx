import React, { useState, useEffect } from "react";
import MoodTracker from "./components/MoodTracker";
import Journal from "./components/Journal";
import Chatbot from "./components/Chatbot";
import JournalHistory from "./components/JournalHistory";
import DarkModeToggle from "./components/DarkModeToggle";
import MoodAnalytics from "./components/MoodAnalytics";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.body.className = darkMode ? "dark" : "";
  }, [darkMode]);

  return (
    <div className="App">
      <DarkModeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
      <h1 className="heading">🧠 MindSpace</h1>
      <MoodTracker />
      <MoodAnalytics />
      <Journal />
      <JournalHistory />
      <Chatbot />
    </div>
  );
}

export default App;
