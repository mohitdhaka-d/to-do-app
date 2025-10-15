import React, { useState } from "react";
import "./Navbar.css"; // Importing the CSS file

function Navbar({ onAddTask }) { 
  const [inputValue, setInputValue] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!inputValue.trim()) return; // prevent empty tasks
    onAddTask(inputValue);
    setInputValue("");
  };

  return (
    <header className="navbar">
      <form onSubmit={handleSubmit} className="navbar-form">
        <input
          type="text"
          placeholder="Enter a task..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="navbar-input"
          id="navbar-input"
        />
        <button type="submit" className="navbar-button">
          Add Task
        </button>
      </form>
    </header>
  );
}

export default Navbar;
