import React from "react";

export default ({ x, y, display, characters, onClick }) => {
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
        {characters.map((char) => (
          <li key={char.name} id={char.name} onClick={(e) => onClick(e)}>
            {char.name}
          </li>
        ))}
      </ul>
    </div>
  );
};
