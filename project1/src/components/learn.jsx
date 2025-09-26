import PropTypes from "prop-types";
function Learn(props) {
  return (
    <>
      <table>
        <thead></thead>
        <tbody>
          <tr>
            <td>Name</td>
            <td>{props.name}</td>
          </tr>
          <tr>
            <td>Age</td>
            <td>{props.age}</td>
          </tr>
          <tr>
            <td>Married?</td>
            <td>{props.married ? "Yes" : "No"}</td>
          </tr>
        </tbody>
      </table>
    </>
  );
}

Learn.propTypes = {
  name: PropTypes.string,
  age: PropTypes.number,
  married: PropTypes.bool,
};

Learn.defaultProps = {
  name: "defalut",
  age: 0,
  married: false,
};

export default Learn;
