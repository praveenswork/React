import React from "react";
import PropTypes from "prop-types";
import Slider from "react-slick";
const userData = [
  {
    name: "White Tiger",
    city: "Ice Mountain",
    description: "One of the Endangerous Spesious",
    skills: ["Skin", "Teeth", "Nails", "Blood", "Furs"],
    online: false,
    profile: "src/assets/tiger.jpg",
  },
  {
    name: "Lion",
    city: "South Africa",
    description: "King of the forest",
    skills: ["Fur", "Teeth", "Nails", "Skin", "Head"],
    online: true,
    profile: "src/assets/lion.jpg",
  },
  {
    name: "Elephant",
    city: "India",
    description: "Stongest animal in this world",
    skills: ["Black", "Tusk", "Ivory", "Nails", "Skins"],
    online: true,
    profile: "src/assets/elephant.jpg",
  },

  {
    name: "Lion",
    city: "South Africa",
    description: "King of the forest",
    skills: ["Fur", "Teeth", "Nails", "Skin", "Head"],
    online: true,
    profile: "src/assets/lion.jpg",
  },
  {
    name: "Elephant",
    city: "India",
    description: "Stongest animal in this world",
    skills: ["Black", "Tusk", "Ivory", "Nails", "Skins"],
    online: true,
    profile: "src/assets/elephant.jpg",
  },
  {
    name: "Elephant",
    city: "India",
    description: "Stongest animal in this world",
    skills: ["Black", "Tusk", "Ivory", "Nails", "Skins"],
    online: true,
    profile: "src/assets/elephant.jpg",
  },
];

function User(props) {
  return (
    <div className="main-container">
      <span className={props.online ? "pro online" : "pro offline"}>
        {props.online ? "ONLINE" : "OFFLINE"}
      </span>
      <img src={props.profile} alt="img" className="img-class" />
      <h3>{props.name}</h3>
      <h3>{props.city}</h3>
      <p>{props.description}</p>
      <div className="buttons">
        <button className="primary">Message</button>
        <button className="primary outline">Follow</button>
      </div>
      <div className="skills">
        <h6>Skills</h6>
        <ul>
          {props.skills.map((skill, index) => (
            <li key={index}>{skill}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const Cards_app = () => {
  return (
    <>
      {userData.map((user, index) => (
        <User
          key={index}
          name={user.name}
          city={user.city}
          description={user.description}
          skills={user.skills}
          online={user.online}
          profile={user.profile}
        />
      ))}
    </>
  );
};

User.propTypes = {
  name: PropTypes.string.isRequired,
  city: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  skills: PropTypes.arrayOf(PropTypes.string).isRequired,
  profile: PropTypes.string.isRequired,
  online: PropTypes.bool.isRequired,
};

export default Cards_app;
