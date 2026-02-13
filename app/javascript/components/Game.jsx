import React from "react";
import { useGame } from "./GameContext";

export default function Game() {
  const { handleDisplayMenu } = useGame();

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
