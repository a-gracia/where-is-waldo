import React from "react";

export default ({ x, y, display }) => {
  const top = `${y}%`;
  const left = `${x}%`;

  return (
    <div
      className="charMenu"
      style={{
        top: top,
        left: left,
        display: display ? "block" : "none",
      }}
    >
      <ul>
        <li>Waldo</li>
        <li>Dog</li>
        <li>Wizard</li>
      </ul>
    </div>
  );
};
