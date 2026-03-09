import React from "react";
import { useState } from "react";
import { performLogin } from "../actions/performLogin";
import { useNavigate } from "react-router-dom";
import { useStore } from "../../../stores/UserStore";

function LoginForm() {
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState({});
  const updateToken = useStore((state) => state.updateToken);
  const updateUserId = useStore((state) => state.updateUserId);
  const updateNickname = useStore((state) => state.updateNickname);
  const updateProfileComplete = useStore(
    (state) => state.updateProfileComplete
  );
  const updateContestManager = useStore((state) => state.updateContestManager);
  const handleChange = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setCredentials((values) => ({ ...values, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    let loginData = await performLogin(credentials, navigate);
    
    if(typeof loginData!== "undefined"){
    console.log(loginData);
    updateToken(loginData.token);
    updateUserId(loginData.userId);
    updateNickname(loginData.nickname);
    updateProfileComplete(loginData.profileComplete);
    updateContestManager(loginData.contestManager);

    // route user according to profile completion
    if (loginData.profileComplete === true) {
      navigate("/home", { replace: true });
    } else {
      navigate("/welcome", { replace: true });
    }}
  };

  // form routers
  const goToRegistration = () => {
    navigate("/registration", { replace: true });
  };
  const goToRecovery = () => {
    navigate("/recovery", { replace: true });
  };

  return (
    <div className="loginForm">
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          name="email"
          placeholder="email"
          onChange={handleChange}
          required
        ></input>
        <input
          type="password"
          name="password"
          placeholder="password"
          onChange={handleChange}
          required
        ></input>
        <button type="submit" className="loginButton">
          Login
        </button>
      </form>
      <div>
        <p onClick={goToRecovery}>forgot password</p>
      </div>
      <button className="signinButton" onClick={goToRegistration}>
        Sign up
      </button>
    </div>
  );
}

export default LoginForm;
