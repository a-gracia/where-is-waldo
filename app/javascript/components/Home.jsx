import React, { useState } from "react";
import { Link } from "react-router-dom";
import Game from "./Game";
import CharacterSelect from "./CharacterSelect";
import Marker from "./Marker";

const MAX_DISTANCE = 10;

export default () => {
  const [markers, setMarkers] = useState([]);
  const [displayMenu, setDisplayMenu] = useState({
    x: 30,
    y: 10,
    display: false,
  });

  const handleMarker = (e) => {
    const normalizedX = (e.nativeEvent.offsetX / e.target.width) * 100;
    const normalizedY = (e.nativeEvent.offsetY / e.target.height) * 100;

    if (checkDistances(normalizedX, normalizedY)) {
      setMarkers([...markers, { x: normalizedX, y: normalizedY }]);
    }
  };

  const handleDisplayMenu = (e) => {
    const normalizedX = (e.nativeEvent.offsetX / e.target.width) * 100;
    const normalizedY = (e.nativeEvent.offsetY / e.target.height) * 100;
    console.log(normalizedX);
    console.log(normalizedY);
    setDisplayMenu({
      x: normalizedX,
      y: normalizedY,
      display: !displayMenu.display,
    });
  };

  return (
    <>
      <div className="container">
        <p className="title">Where is Waldo?</p>
        <p className="timer">Time: 0:00:00</p>
        <CharacterSelect {...displayMenu} />
        <Game
          handleMarker={handleMarker}
          handleDisplayMenu={handleDisplayMenu}
        />
        {markers.map((marker) => (
          <Marker {...marker} />
        ))}
      </div>
    </>
  );
};

function checkDistances(normalizedX, normalizedY) {
  // Dummy function to be replaced for API
  const characters = [{ x: 61.89, y: 37.31, name: "Waldo" }];

  const nearCharacters = characters.filter((char) => {
    const distance =
      ((normalizedX - char.x) ** 2 + (normalizedY - char.y) ** 2) ** 0.5;

    if (distance < MAX_DISTANCE) {
      return char;
    }
  });

  return nearCharacters.length > 0;
}
