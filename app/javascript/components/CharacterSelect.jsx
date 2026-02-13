import React from "react";
import { useGame } from "./GameContext";

export default () => {
  const { displayMenu, characters, handleMarker } = useGame();

  const { x, y, display } = displayMenu;
  const onClick = handleMarker;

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
