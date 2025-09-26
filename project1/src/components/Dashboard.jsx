import React, { useState } from "react";

const Dashboard = () => {
  const [user, setUser] = useState({
    name: "",
    age: 0,
    gender: "male",
    ismarried: false,
    email: "",
    country: "",
  });
  function changeName(event) {
    const name = event.target.name;
    const value =
      event.target.type === "checkbox"
        ? event.target.checked
        : event.target.value;
    setUser({ ...user, [name]: value });
  }

  return (
    <>
      <table style={{ width: "50%" }}>
        <tr>
          <th>Name</th>
          <td>{user.name}</td>
        </tr>
        <tr>
          <th>Age</th>
          <td>{user.age}</td>
        </tr>
        <tr>
          <th>Gender</th>
          <td>{user.gender}</td>
        </tr>
        <tr>
          <th>Is married</th>
          <td>{user.ismarried ? "married" : "not married"}</td>
        </tr>
        <tr>
          <th>Email</th>
          <td>{user.email}</td>
        </tr>
        <tr>
          <th>Country</th>
          <td>{user.country}</td>
        </tr>
      </table>

      <form action="">
        <label htmlFor="">Name </label>
        <input
          placeholder="Enter your name"
          type="text"
          onChange={changeName}
          name="name"
          value={user.name}
        />
        <br />
        <br />
        <label htmlFor="">age </label>
        <input
          placeholder="Enter your age"
          type="text"
          onChange={changeName}
          name="age"
          value={user.age}
        />
        <br />
        <br />
        <input
          type="radio"
          name="gender"
          onChange={changeName}
          value="Male"
          checked={user.gender == "Male"}
        />
        <label htmlFor="">Male</label>
        <input
          type="radio"
          name="gender"
          onChange={changeName}
          value="Female"
          checked={user.gender == "Female"}
        />
        <label htmlFor="">Female</label> <br /> <br />
        <input
          type="checkbox"
          onChange={changeName}
          name="ismarried"
          checked={user.ismarried}
        />
        <label htmlFor="">is married</label>
        <br /> <br />
        <label htmlFor="">email</label>
        <input
          placeholder="Enter your email"
          type="text"
          onChange={changeName}
          name="email"
          value={user.email}
        />{" "}
        <br /> <br />
        <label htmlFor="">country</label>
        <select value={user.country} name="country" onChange={changeName}>
          <option value="India">Inida</option>
          <option value="USA">USA</option>
          <option value="Japan">Japan</option>
        </select>
      </form>
    </>
  );
};

export default Dashboard;
