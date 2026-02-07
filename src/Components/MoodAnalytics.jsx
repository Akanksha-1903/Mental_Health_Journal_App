import React, { useEffect, useState } from 'react';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

function MoodAnalytics() {
  const [moodCounts, setMoodCounts] = useState({});

  useEffect(() => {
    const counts = {};
    Object.keys(localStorage).forEach((key) => {
      if (key.startsWith("mood-")) {
        const mood = localStorage.getItem(key);
        counts[mood] = (counts[mood] || 0) + 1;
      }
    });
    setMoodCounts(counts);
  }, []);

  const data = {
    labels: Object.keys(moodCounts),
    datasets: [
      {
        label: 'Mood Distribution',
        data: Object.values(moodCounts),
        backgroundColor: [
          '#4CAF50',
          '#F44336',
          '#FF9800',
          '#2196F3',
          '#9C27B0'
        ],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="card">
      <h2>Mood Analytics</h2>
      <Pie data={data} />
    </div>
  );
}

export default MoodAnalytics;