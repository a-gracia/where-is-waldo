import React from "react";

export default function Game({ handleMarker, handleDisplayMenu }) {
  return (
    <img
      className="game-image"
      src="/waldo.jpg"
      alt=""
      onClick={(e) => {
        handleMarker(e);
        handleDisplayMenu(e);
      }}
    />
  );
}
