import React, { useState } from 'react';

function Journal() {
  const [entry, setEntry] = useState("");

  const saveJournal = () => {
    const today = new Date().toLocaleDateString();
    const logs = JSON.parse(localStorage.getItem("journal") || "[]");
    logs.push({ date: today, entry });
    localStorage.setItem("journal", JSON.stringify(logs));
    alert("Journal saved!");
    setEntry(""); // clear the input
  };

  return (
    <div className="card">
      <h2>📝 Daily Journal</h2>
      <textarea
        rows="5"
        placeholder="Write your thoughts here..."
        value={entry}
        onChange={(e) => setEntry(e.target.value)}
      />
      <br />
      <button onClick={saveJournal}>Save Journal</button>
    </div>
  );
}

export default Journal;