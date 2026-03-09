import React from "react";
import { useNavigate } from "react-router-dom";
import ILMlogo from "../../../assets/logo-square-big-ilm.png";
import { performNewValidation } from "../actions/performNewValidation";

function InvalidatedPanel(props) {
  const navigate = useNavigate();

function sendNewLink() {
  const validationType = "NEWREGISTER";
  performNewValidation(props.user, validationType, navigate);
}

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
            <h1 className="validationTitle">Ups!</h1>
            <h4>invalid or expired link</h4>
            <button
              type="submit"
              className="validationButton"
              onClick={sendNewLink}
            >
              Send me another link
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default InvalidatedPanel;
