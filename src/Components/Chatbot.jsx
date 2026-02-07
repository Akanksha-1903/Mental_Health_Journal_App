import React, { useState } from 'react';

const responses = [
  "You are stronger than you think.",
  "It's okay to take a break.",
  "You've survived 100% of your worst days.",
  "Keep going, your future self will thank you.",
  "Breathe. You got this."
];

function Chatbot() {
  const [message, setMessage] = useState("");
  const [botReply, setBotReply] = useState("");

  const sendMessage = () => {
    const reply = responses[Math.floor(Math.random() * responses.length)];
    setBotReply(reply);
  };

  return (
    <div className="card">
      <h2>Talk to MindBot 🤖</h2>
      <input 
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Say something..."
      />
      <button onClick={sendMessage}>Send</button>
      {botReply && <p><strong>Bot:</strong> {botReply}</p>}
    </div>
  );
}

export default Chatbot;