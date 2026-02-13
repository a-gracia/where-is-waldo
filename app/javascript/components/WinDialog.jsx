import React from "react";
import { useGame } from "./GameContext";

export default () => {
  let { characters, foundCounter, markers } = useGame();

  const gameOver = foundCounter === characters.length;

  return gameOver ? (
    <div className="winDialog">
      <h1>Congratulations!</h1>
      <p>You found all the characters</p>
      <p>Your time was: TIME</p>
      <p>Register your name:</p>
      <input type="text" />
      <button>Submit</button>
    </div>
  ) : null;
};
