import React, { useState } from "react";

const NameChange = () => {
  const [user, setUser] = useState({
    fname: "Praveen",
    lname: "S",
    age: "20",
  });
  function changeName(e) {
    setUser((user) => {
      return { ...user, [e.target.name]: e.target.value };
    });
  }
  return (
    <>
      <h3>
        {user.fname} {user.lname} {user.age}
      </h3>
      <form action="">
        <label htmlFor="">First Name : </label>
        <input
          type="text"
          onChange={changeName}
          value={user.fname}
          name="fname"
        />
        <label htmlFor="">Lastt Name : </label>
        <input
          type="text"
          onChange={changeName}
          value={user.lname}
          name="lname"
        />
        <label htmlFor="">AGE : </label>
        <input type="text" onChange={changeName} value={user.age} name="age" />
      </form>
    </>
  );
};

export default NameChange;
