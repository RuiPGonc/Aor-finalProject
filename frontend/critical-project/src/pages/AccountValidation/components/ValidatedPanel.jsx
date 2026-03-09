import React from "react";
import { useNavigate } from "react-router-dom";
import ILMlogo from "../../../assets/logo-square-big-ilm.png";

function ValidatedPanel(props) {
  const navigate = useNavigate();
  const goToLogin = () => {
    navigate("/", { replace: true });
  };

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
            <h1 className="validationTitle">{props.title}</h1>
            <h4>{props.subtitle}</h4>
            <button
              type="submit"
              className="validationButton"
              onClick={goToLogin}
            >
              Go to Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ValidatedPanel;
