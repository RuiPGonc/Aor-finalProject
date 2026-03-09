import React from "react";
import "./Login.css";
import LoginForm from "./components/LoginForm";
import ILMlogo from "../../assets/logo-square-big-ilm.png";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Login() {
  return (
    <>
    <ToastContainer/>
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
            <h1 className="criticalTitle">Critical</h1>
            <h4>software</h4>
          </div>
          <LoginForm />
        </div>
      </div>
    </div>
    </>
  );
}

export default Login;
