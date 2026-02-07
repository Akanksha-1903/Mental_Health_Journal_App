import React, { useState } from 'react';

const moods = ["Happy", "Sad", "Anxious", "Angry", "Excited"];

function MoodTracker() { const [selectedMood, setSelectedMood] = useState(""); const [selectedDate, setSelectedDate] = useState(() => { const today = new Date().toISOString().split('T')[0]; return today; });

const saveMood = () => { const formattedDate = new Date(selectedDate).toLocaleDateString(); localStorage.setItem(`mood-${formattedDate}`, selectedMood); alert("Mood saved!"); window.location.reload(); };

return ( <div className="card"> <h2>How are you feeling today?</h2>

<label style={{ display: 'block', marginBottom: '10px' }}>
    Select Date:
    <input
      type="date"
      value={selectedDate}
      onChange={(e) => setSelectedDate(e.target.value)}
    />
  </label>

  <label>
    Select Mood:
    <select
      onChange={(e) => setSelectedMood(e.target.value)}
      value={selectedMood}
    >
      <option value="">Select Mood</option>
      {moods.map((mood) => (
        <option key={mood} value={mood}>{mood}</option>
      ))}
    </select>
  </label>

  <button onClick={saveMood} style={{ marginTop: '10px' }}>Save Mood</button>
</div>

); }

export default MoodTracker;