import React from "react";

export default ({ x, y }) => {
  const top = `${y}%`;
  const left = `${x}%`;

  return (
    <div
      style={{
        position: "absolute",
        top: top,
        left: left,
        width: "3vw",
        height: "3vw",
        border: "solid 5px red",
        fontSize: "xx-large",
        transform: "translate(-50%, -50%)",
      }}
    ></div>
  );
};
