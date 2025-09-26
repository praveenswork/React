import React from "react";
import PropTypes from "prop-types";

export const Oneof_props = (props) => {
  const { color, handleClick } = props;
  // const { handleClick } = props;

  return (
    <>
      <div style={{ backgroundColor: color }}>
        <p>This component has a background {color}</p>
        <button
          onClick={handleClick}
          style={{
            backgroundColor: "blue",
            color: "white",
            padding: "10px",
            border: "none",
            cursor: "pointer",
          }}
        >
          Click Me
        </button>
      </div>
    </>
  );
};

Oneof_props.proptypes = {
  color: PropTypes.oneOf(["green", "blue", "red"]).isRequired,
};

export default Oneof_props;
