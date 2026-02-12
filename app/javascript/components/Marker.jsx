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
        color: "red",
        fontSize: "xx-large",
        transform: "translate(-50%, -50%)",
      }}
    >
      X
    </div>
  );
};
