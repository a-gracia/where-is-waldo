import React, { createContext, useReducer, useState } from "react";
import Routes from "../routes";
import { GameProvider } from "./GameContext";

export default (props) => {
  return <GameProvider>{Routes}</GameProvider>;
};
