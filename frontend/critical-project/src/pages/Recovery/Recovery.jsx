import React, { useEffect, useState } from "react";
import "./Recovery.css";
import RecoveryForm from "./components/RecoveryForm";
import ILMlogo from "../../assets/logo-square-big-ilm.png";

function Recovery() {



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
            <h4>recovery email</h4>
          </div>
          <RecoveryForm />
        </div>
      </div>
    </div>
  );
}

export default Recovery;