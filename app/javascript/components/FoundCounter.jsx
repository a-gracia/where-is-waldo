import React from "react";
import { useGame } from "./GameContext";

export default () => {
  const { foundCounter, characters } = useGame();
  return (
    <div className="foundCounter">
      Found: {foundCounter}/{characters.length}
    </div>
  );
};
