import React from "react";

export default ({ x, y, image }) => {
  const top = `${y}%`;
  const left = `${x}%`;

  return (
    <img
      src={image}
      style={{
        backgroundColor: "white",
        position: "absolute",
        top: top,
        left: left,
        width: "4vw",
        height: "4vw",
        border: "solid 3px red",
        borderRadius: "100px",
        transform: "translate(-50%, -50%)",
      }}
    ></img>
  );
};
