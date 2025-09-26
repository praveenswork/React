import React from "react";
// const items = ["apple", "banana", "cucumber"];
const Arrays_props = (props) => {
  const { items } = props;
  return (
    <div>
      <ul>
        {items.map((item) => (
          <li key={item.id}> {item.name}</li>
        ))}
      </ul>
    </div>
  );
};

Arrays_props.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      id: Proptypes.number.isRequired,
      name: Proptypes.string.isRequired,
    })
  ),
};

export default Arrays_props;
