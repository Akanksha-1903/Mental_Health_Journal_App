import React, { useState, useEffect } from 'react';

function JournalHistory() {
  const [logs, setLogs] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const savedLogs = JSON.parse(localStorage.getItem("journal") || "[]");
    setLogs(savedLogs.reverse()); // newest first
  }, []);

  const filteredLogs = logs.filter(log =>
    log.entry.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="card">
      <h2>📖 Journal History</h2>
      <input
        type="text"
        placeholder="Search journal entries..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      {filteredLogs.length === 0 ? (
        <p>No journal entries found.</p>
      ) : (
        <ul>
          {filteredLogs.map((log, index) => (
            <li key={index}>
              <strong>{log.date}</strong><br />
              {log.entry}
              <hr />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default JournalHistory;