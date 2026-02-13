import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Game from "./Game";
import CharacterSelect from "./CharacterSelect";
import Marker from "./Marker";

const MAX_DISTANCE = 10;

export default () => {
  const [timer, setTimer] = useState(0);

  useEffect(() => {
    const key = setInterval(() => {
      setTimer((timer) => timer + 1);
    }, 1000);

    return () => {
      clearInterval(key);
    };
  }, []);

  const normalizedCoordsRef = useRef({ x: 0, y: 0 });

  const [characters, setCharacters] = useState([
    { x: 61.89, y: 37.31, name: "Waldo", image: "/waldo.webp" },
    { x: 77.22, y: 40, name: "Wenda", image: "/wenda.webp" },
    { x: 10.72, y: 34.31, name: "Odlaw", image: "/odlaw.webp" },
    { x: 27.09, y: 35.22, name: "Wizard", image: "/wizard.webp" },
    { x: 50, y: 50, name: "Woof", image: "/woof.webp" },
  ]);

  const [markers, setMarkers] = useState([]);
  const [displayMenu, setDisplayMenu] = useState({
    x: 0,
    y: 0,
    display: false,
  });

  const handleMarker = (e) => {
    const normalizedX = normalizedCoordsRef.current.x;
    const normalizedY = normalizedCoordsRef.current.y;
    const characterName = e.target.id;
    const characterImage = characters.find(
      (char) => char.name === characterName,
    ).image;

    if (checkDistances(characters, normalizedX, normalizedY, characterName)) {
      setMarkers([
        ...markers,
        { x: normalizedX, y: normalizedY, image: characterImage },
      ]);
    }
    toggleMenu();
  };

  const handleDisplayMenu = (e) => {
    const normalizedX = (e.nativeEvent.offsetX / e.target.width) * 100;
    const normalizedY = (e.nativeEvent.offsetY / e.target.height) * 100;
    console.log(normalizedX);
    console.log(normalizedY);
    normalizedCoordsRef.current.x = normalizedX;
    normalizedCoordsRef.current.y = normalizedY;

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
        <div className="title">Where is Waldo?</div>
        <div className="timer">
          Time: {Math.floor(timer / 60)}:
          {(timer % 60).toString().padStart(2, "0")}
        </div>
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

function checkDistances(characters, normalizedX, normalizedY, character) {
  // Dummy function to be replaced for API

  const nearCharacters = characters.filter((char) => {
    const distance =
      ((normalizedX - char.x) ** 2 + (normalizedY - char.y) ** 2) ** 0.5;

    if (distance < MAX_DISTANCE && char.name === character) {
      return char;
    }
  });

  return nearCharacters.length > 0;
}
