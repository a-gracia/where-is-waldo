import React, { useState } from "react";
import { useGame } from "./GameContext";
import submitRecord from "../helpers/submitRecord";

export default () => {
  let {
    characters,
    foundCounter,
    setFoundCounter,
    setTimer,
    completionTime,
    setMarkers,
  } = useGame();

  const gameOver = foundCounter === characters.length;
  const [name, setName] = useState("Your name");

  return gameOver ? (
    <div className="winDialog">
      <h1>Congratulations!</h1>
      <p>You found all the characters</p>
      <p>Your time was: {completionTime.current} seconds</p>
      <p>Register your name:</p>
      <input
        type="text"
        value={name}
        onChange={(e) => {
          setName(e.target.value);
        }}
      />
      <p>
        {name}: {completionTime.current}
      </p>
      <button
        onClick={async () => {
          const submit = await submitRecord({
            name: name,
            time: completionTime.current,
          });

          setTimer(0);
          setFoundCounter(0);
          setMarkers([]);
        }}
      >
        Submit
      </button>
    </div>
  ) : null;
};
