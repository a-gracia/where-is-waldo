import React, { useRef, useState } from "react";
import Game from "./Game";
import CharacterSelect from "./CharacterSelect";
import Marker from "./Marker";
import Timer from "./Timer";
import WinDialog from "./WinDialog";
import { useGame } from "./GameContext";

export default () => {
  let {
    characters,
    foundCounter,
    handleDisplayMenu,
    markers,
    handleMarker,
    displayMenu,
  } = useGame();

  return (
    <>
      <div className="container">
        <div className="title">Where is Waldo?</div>
        <div className="foundCounter">
          Found: {foundCounter}/{characters.length}
        </div>
        <Timer />

        <Game handleDisplayMenu={handleDisplayMenu} />

        {markers.map((marker) => (
          <Marker key={marker.name} {...marker} />
        ))}

        <CharacterSelect
          {...displayMenu}
          characters={characters}
          onClick={handleMarker}
        />
        {foundCounter === characters.length ? <WinDialog /> : null}
      </div>
    </>
  );
};
