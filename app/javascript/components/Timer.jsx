import React from "react";
import { useState, useEffect } from "react";
import { useGame } from "./GameContext";

export default () => {
  const { timer, setTimer } = useGame();

  useEffect(() => {
    const key = setInterval(() => {
      setTimer((timer) => timer + 1);
    }, 1000);

    return () => {
      clearInterval(key);
    };
  }, []);

  return (
    <div className="timer">
      Time: {Math.floor(timer / 60)}:{(timer % 60).toString().padStart(2, "0")}
    </div>
  );
};
