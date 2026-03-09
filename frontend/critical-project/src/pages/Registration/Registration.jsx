import React from "react";
import "./Registration.css";
import RegistrationForm from "./components/RegistrationForm";
import ILMlogo from "../../assets/logo-square-big-ilm.png"

function Registration() {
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
            <h1 className="signinFormTitle">Sign up</h1>
            <RegistrationForm />
        </div>
      </div>
    </div>
  );
}

export default Registration;

