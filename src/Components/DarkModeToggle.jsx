import React from 'react';

function DarkModeToggle({ darkMode, setDarkMode }) {
  return (
    <div className="card">
      <label style={{ fontWeight: 'bold', fontSize: '16px' }}>
        <input
          type="checkbox"
          checked={darkMode}
          onChange={() => setDarkMode(!darkMode)}
          style={{ marginRight: '10px' }}
        />
        🌙 Toggle Dark Mode
      </label>
    </div>
  );
}

export default DarkModeToggle;