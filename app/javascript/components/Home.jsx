import React, { useState } from "react";
import { Link } from "react-router-dom";
import Game from "./Game";

import Marker from "./Marker";

const MAX_DISTANCE = 10;

export default () => {
  const [markers, setMarkers] = useState([]);

  const handleMarker = (e) => {
    const normalizedX = (e.nativeEvent.offsetX / e.target.width) * 100;
    const normalizedY = (e.nativeEvent.offsetY / e.target.height) * 100;
    console.log(`x: ${normalizedX}, y: ${normalizedY}`);
    if (checkDistances(normalizedX, normalizedY)) {
      setMarkers([...markers, { x: normalizedX, y: normalizedY }]);
    }
  };

  const markersDOM = markers.map((marker) => <Marker {...marker} />);

  return (
    <>
      <h1>Where is Waldo?</h1>
      <p>Time: 0:00:00</p>
      <div className="container">
        <Game handleMarker={handleMarker} />
        {markersDOM}
      </div>
    </>
  );
};

function checkDistances(normalizedX, normalizedY) {
  // Dummy function to be replaced for API
  const characters = [
    { x: 50, y: 50, name: "Waldo" },
    { x: 25, y: 25, name: "Motas" },
  ];

  const nearCharacters = characters.filter((char) => {
    const distance =
      ((normalizedX - char.x) ** 2 + (normalizedY - char.y) ** 2) ** 0.5;

    if (distance < MAX_DISTANCE) {
      return char;
    }
  });

  return nearCharacters.length > 0;
}
