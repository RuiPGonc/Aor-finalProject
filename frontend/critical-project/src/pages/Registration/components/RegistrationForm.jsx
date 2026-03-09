import React from "react";
import { useState } from "react";
import { performRegistration } from "../actions/performRegistration";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function RegistrationForm() {
  const navigate = useNavigate();
  const [email, setEmail] = useState({});
  const [security, setSecurity] = useState({});
 
  const handleEmailChange = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setEmail((values) => ({ ...values, [name]: value }));
  };
  const handleSecurityChange = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setSecurity((values) => ({ ...values, [name]: value }));
  };
  
  // FUNCTIONS

  const goToLogin = () => {
    navigate("/", { replace: true });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    performRegistration(email, security, navigate);
  };

  return (
    <><ToastContainer />
    <div className="signinForm">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="email"
          placeholder="email"
          onChange={handleEmailChange}
          required
        ></input>
        <input
          type="password"
          name="password"
          placeholder="password"
          title="8 Chars (min) | 1 Upper | 1 Lower | 1 Num | 1 Symb"
          onChange={handleSecurityChange}
          required
        ></input>
        <input
          type="password"
          name="passwordConfirmation"
          placeholder="confirm password"
          onChange={handleSecurityChange}
          required
        ></input>
        <button onClick={goToLogin} className="registrationBackButton">
          Back
        </button>
        <button type="submit" className="registrationSigninButton">
          Sign up
        </button>
      </form>
    </div>
    </>
  );
}

export default RegistrationForm;
