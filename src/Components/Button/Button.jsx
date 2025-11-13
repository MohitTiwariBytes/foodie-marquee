import React from "react";
import "./Button.css";

export default function Button({ text, styles, onClick }) {
  return (
    <div className="main-btn">
      <button onClick={onClick} style={styles}>
        {text}
      </button>
    </div>
  );
}
