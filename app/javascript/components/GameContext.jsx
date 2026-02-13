import React, { createContext, useContext, useState, useRef } from "react";

const MAX_DISTANCE = 1;
const GameContext = createContext();

export function useGame() {
  return useContext(GameContext);
}

export function GameProvider({ children }) {
  // Define characters
  const [characters, setCharacters] = useState([
    { x: 61.89, y: 37.31, name: "Waldo", image: "/waldo.webp" },
    { x: 77.22, y: 40, name: "Wenda", image: "/wenda.webp" },
    { x: 10.72, y: 34.31, name: "Odlaw", image: "/odlaw.webp" },
    { x: 27.09, y: 35.22, name: "Wizard", image: "/wizard.webp" },
    //{ x: 50, y: 50, name: "Woof", image: "/woof.webp" },
  ]);

  // Reference for normalized coordinates
  const normalizedCoordsRef = useRef({});

  // Counter state for found characters
  const [foundCounter, setFoundCounter] = useState(0);

  // Markers storage
  const [markers, setMarkers] = useState([]);

  // Menu coordinates state
  const [displayMenu, setDisplayMenu] = useState({
    x: 0,
    y: 0,
    display: false,
  });

  // State for timer
  const [timer, setTimer] = useState(0);

  // Reference for completion time

  let completionTime = useRef();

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
        {
          x: normalizedX,
          y: normalizedY,
          image: characterImage,
          name: characterName,
        },
      ]);
      setFoundCounter((foundCounter) => foundCounter + 1);
      completionTime.current = timer;
    }
    toggleMenu();
  };

  const handleDisplayMenu = (e) => {
    const normalizedX = (e.nativeEvent.offsetX / e.target.width) * 100;
    const normalizedY = (e.nativeEvent.offsetY / e.target.height) * 100;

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
    <GameContext.Provider
      value={{
        characters,
        foundCounter,
        handleDisplayMenu,
        markers,
        handleMarker,
        displayMenu,
        timer,
        setTimer,
        completionTime,
        setFoundCounter,
        setMarkers,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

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
