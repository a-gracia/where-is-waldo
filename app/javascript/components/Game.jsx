import React from "react";
import { useGame } from "./GameContext";
import getMap from "../helpers/getMap";
export default function Game() {
  const { handleDisplayMenu } = useGame();

  const { imageURL, error, loading } = getMap();
  console.log(imageURL);
  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error. Please reload the page.</div>;
  }

  return (
    <img
      className="game-image"
      src={imageURL.image}
      alt=""
      onClick={(e) => {
        handleDisplayMenu(e);
      }}
    />
  );
}
