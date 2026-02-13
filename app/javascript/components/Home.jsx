import React, { useRef, useState } from "react";
import Game from "./Game";
import CharacterSelect from "./CharacterSelect";
import Marker from "./Marker";
import Timer from "./Timer";
import WinDialog from "./WinDialog";

const MAX_DISTANCE = 1;

export default () => {
  const [foundCounter, setFoundCounter] = useState(0);

  const normalizedCoordsRef = useRef({});

  const [characters, setCharacters] = useState([
    { x: 61.89, y: 37.31, name: "Waldo", image: "/waldo.webp" },
    { x: 77.22, y: 40, name: "Wenda", image: "/wenda.webp" },
    { x: 10.72, y: 34.31, name: "Odlaw", image: "/odlaw.webp" },
    { x: 27.09, y: 35.22, name: "Wizard", image: "/wizard.webp" },
    //{ x: 50, y: 50, name: "Woof", image: "/woof.webp" },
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
        {
          x: normalizedX,
          y: normalizedY,
          image: characterImage,
          name: characterName,
        },
      ]);
      setFoundCounter((foundCounter) => foundCounter + 1);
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
