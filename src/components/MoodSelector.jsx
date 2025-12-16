import { useState } from "react";
import "./MoodSelector.css";

function MoodSelector({ onSelect }) {
  const [activeMood, setActiveMood] = useState(null);

  const moods = [
    { id: "work", label: "Work" },
    { id: "date", label: "Date" },
    { id: "quick", label: "Quick Bite" },
    { id: "budget", label: "Budget" },
  ];

  const handleSelect = (mood) => {
    setActiveMood(mood);
    onSelect(mood);
  };

  return (
    <div className="mood-container">
      {moods.map((mood) => (
        <button
          key={mood.id}
          className={`mood-btn ${
            activeMood === mood.id ? "active" : ""
          }`}
          onClick={() => handleSelect(mood.id)}
        >
          {mood.label}
        </button>
      ))}
    </div>
  );
}

export default MoodSelector;
