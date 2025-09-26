import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// import App from "./App.jsx";
import "./index.css";
// import "./QrGenerator.css";
// import "./App.css";
// import ScrollWeb from "./components/ScrollWeb";
// import Dashboard from "./components/dashboard.jsx";
import AdvicesAPI from "./components/AdvicesAPI.jsx";

// import NameChange from "./components/NameChange";
// import ColorChange from "./components/ColorChange";
import Cards_app from "./components/Cards_app.jsx";
import NameChange from "./components/NameChange.jsx";
import Dashboard from "./components/Dashboard.jsx";
// import QrGenerator from "./components/QrGenerator.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {
      /* {<App />}  <Cards_app />  <QrGenerator /> <ColorChange /><NameChange /> */
      // <ScrollWeb />
      // <Dashboard />
      // <AdvicesAPI />
      // <NameChange />
      <Dashboard />
    }
  </StrictMode>
);
