import React, { useState } from "react";
import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(true);

  const switchTheme = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className={darkMode ? "app dark" : "app light"}>
      <h1 style={{ marginBottom: "20px", fontWeight: "bold" }}>Theme Switcher</h1>

      <button onClick={switchTheme} style={{ padding: "10px 20px", fontSize: "16px", marginTop: "20px", cursor: "pointer", borderRadius: "8px", border: "none", marginBottom: "100px" }}>
        Switch to {darkMode ? "Light" : "Dark"} Mode
      </button>
    </div>
  );
}

export default App;