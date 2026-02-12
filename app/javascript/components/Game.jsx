import React from "react";

export default function Game({ handleDisplayMenu }) {
  return (
    <img
      className="game-image"
      src="/waldo.jpg"
      alt=""
      onClick={(e) => {
        handleDisplayMenu(e);
      }}
    />
  );
}
