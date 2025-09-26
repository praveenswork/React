import Learn from "./components/learn.jsx";
import Oneof_props from "./components/Oneof_props.jsx";
// import Arrays_props from "./components/arrays_props.jsx";
const items = ["item1", "item2", "item3"];
const App = () => {
  const items1 = [
    { id: 1, name: "apple" },
    { id: 2, name: "banana" },
    { id: 3, name: "cherry" },
  ];
  const handleClick = () => {
    alert("button clicked");
  };
  return (
    <>
      <nav>
        <ul>
          {items.map((item, index) => (
            <li key={index}> {item}</li>
          ))}
        </ul>
      </nav>
      <Learn name="Dharshan" age={32} married={false} />
      <Learn name="Nitheesh" age={42} married={false} />
      <Learn name="Elango" age={52} married={true} />
      <Learn />
      {/* <Arrays_props /> */}
      <Oneof_props handleClick={handleClick} color={"aqua"} />
    </>
  );
};

export default App;
