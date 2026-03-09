import React from "react";
import "./NewPassword.css";
import NewPasswordForm from "./components/NewPasswordForm";
import ILMlogo from "../../assets/logo-square-big-ilm.png";

function NewPassword() {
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
          <div>
            <h1 className="criticalTitle">Insert</h1>
            <h4>new password</h4>
          </div>
          <NewPasswordForm />
        </div>
      </div>
    </div>
  );
}

export default NewPassword;