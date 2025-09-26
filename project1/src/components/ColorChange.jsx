import React, { useCallback, useState } from "react";

const ColorChange = () => {
  const [color, setColor] = useState("red");
  const [button, setButton] = useState("green");
  function change() {
    {
      color == "green" ? setColor("red") : setColor("green");
    }
    {
      button == "red" ? setButton("green") : setButton("red");
    }
  }
  return (
    <>
      <h1 style={{ color: color }}>{color}</h1>
      <button onClick={change}>{button}</button>
    </>
  );
};

export default ColorChange;
