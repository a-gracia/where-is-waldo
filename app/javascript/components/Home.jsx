import React, { useRef, useState } from "react";
import Game from "./Game";
import CharacterSelect from "./CharacterSelect";
import Marker from "./Marker";
import Timer from "./Timer";
import WinDialog from "./WinDialog";
import FoundCounter from "./FoundCounter";
import Title from "./Title";
import { useGame } from "./GameContext";

export default () => {
  let { markers } = useGame();

  return (
    <>
      <div className="container">
        <Title />
        <FoundCounter />
        <Timer />

        <Game />

        {markers.map((marker) => (
          <Marker key={marker.name} {...marker} />
        ))}

        <CharacterSelect />
        <WinDialog />
      </div>
    </>
  );
};
