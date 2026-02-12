import React from "react";

export default function Game({ handleMarker }) {
  return (
    <img
      className="game-image"
      src="/waldo.jpg"
      alt=""
      onClick={(e) => {
        handleMarker(e);
      }}
    />
  );
}
