import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import Game from "./Game";
import CharacterSelect from "./CharacterSelect";
import Marker from "./Marker";

const MAX_DISTANCE = 10;

export default () => {
  const normalizedCoordsRef = useRef({ x: 0, y: 0 });

  const [characters, setCharacters] = useState([
    { x: 61.89, y: 37.31, name: "Waldo" },
    { x: 50, y: 50, name: "Dog" },
  ]);

  const [markers, setMarkers] = useState([]);
  const [displayMenu, setDisplayMenu] = useState({
    x: 0,
    y: 0,
    display: false,
  });

  const handleMarker = () => {
    const normalizedX = normalizedCoordsRef.current.x;
    const normalizedY = normalizedCoordsRef.current.y;

    if (checkDistances(characters, normalizedX, normalizedY)) {
      setMarkers([...markers, { x: normalizedX, y: normalizedY }]);
    }
    toggleMenu();
  };

  const handleDisplayMenu = (e) => {
    const normalizedX = (e.nativeEvent.offsetX / e.target.width) * 100;
    const normalizedY = (e.nativeEvent.offsetY / e.target.height) * 100;

    normalizedCoordsRef.current.x = normalizedX;
    normalizedCoordsRef.current.y = normalizedY;

    console.log(e.nativeEvent.offsetX);

    setDisplayMenu({
      ...displayMenu,
      x: normalizedX,
      y: normalizedY,
      display: !displayMenu.display,
    });
  };

  const toggleMenu = () => {
    setDisplayMenu({ ...displayMenu, display: !displayMenu.display });
  };

  return (
    <>
      <div className="container">
        <p className="title">Where is Waldo?</p>
        <p className="timer">Time: 0:00:00</p>
        <CharacterSelect
          {...displayMenu}
          characters={characters}
          onClick={handleMarker}
        />

        <Game handleDisplayMenu={handleDisplayMenu} />

        {markers.map((marker) => (
          <Marker {...marker} />
        ))}
      </div>
    </>
  );
};

function checkDistances(characters, normalizedX, normalizedY) {
  // Dummy function to be replaced for API

  const nearCharacters = characters.filter((char) => {
    const distance =
      ((normalizedX - char.x) ** 2 + (normalizedY - char.y) ** 2) ** 0.5;

    if (distance < MAX_DISTANCE) {
      return char;
    }
  });

  return nearCharacters.length > 0;
}
