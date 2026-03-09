import React from "react";
import "./Welcome.css";
import WelcomeForm from "./components/WelcomeForm";
import ILMlogo from "../../assets/logo-square-big-ilm.png"
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Welcome() {
  return (
    <div className="generalContainer">
      <div className="split left">
        <div className="centered">
          <img src={ILMlogo} alt="ILM Logo" />
        </div>
      </div>
      <div className="vertical"></div>
      <div className="split right">
        <div className="centered">
            <h1 className="welcomeFormTitle">Welcome</h1>
            <WelcomeForm />
        </div>
      </div>
    </div>
  );
}

export default Welcome;
