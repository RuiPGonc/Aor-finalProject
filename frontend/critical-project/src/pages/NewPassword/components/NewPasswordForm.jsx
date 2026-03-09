import React, { useEffect, useState } from "react";
import { setNewPassword } from "../actions/setNewPassword";
import { useNavigate, useParams } from "react-router-dom";
import { checkPasswordStrength } from "../../Registration/actions/checkPasswordStrength";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function RecoveryForm() {
  //http://localhost:3000/newPasswordValidation/6&0524C6159A814468E67D4BC34EDD56AE

  const navigate = useNavigate();
  const [password, setPassword] = useState();
  const [confirm, setConfirm] = useState();
  const { urlInfo } = useParams();
  const [userId, setUserId] = useState();
  const [token, setToken] = useState();

  useEffect(() => {
    const info = urlInfo.split("&");
    const id = info[0];
    const token = info[1];
    setUserId(id);
    setToken(token);
  });

  const handleSubmit = async (event) => {
    event.preventDefault();
    const secutity = {
      password: password.pass,
      passwordConfirmation: confirm.pass,
    };
    if (checkPasswordStrength(secutity)) {
      console.log(password.pass);
      setNewPassword(password.pass, userId, token, navigate).then(
        (response) => {
          if (typeof response !== "undefined" && response.status === 200) {
            toast.info("Password changed. You can make login", {
              position: toast.POSITION.TOP_LEFT,
              className: "toast-message",
              hideProgressBar: true,
              autoClose: 3000,
            });
            setTimeout(() => {navigate("/", { replace: true });}, 1500);
          }
        }
      );
    }
  };

  const handleChange = (e) => {
    const pass = e.target.value;
    setPassword((prev) => ({ ...prev, pass }));
  };
  const handleChangeConfirmPass = (e) => {
    const pass = e.target.value;
    setConfirm((prev) => ({ ...prev, pass }));
  };

  const goToLogin = () => {
    navigate("/", { replace: true });
  };

  return (
    <>
    <ToastContainer />
    <div className="loginForm">
      <form onSubmit={handleSubmit}>
        <input
          type="password"
          placeholder="password *"
          required
          onChange={handleChange}
        ></input>
        <input
          type="password"
          placeholder="confirm password *"
          required
          onChange={handleChangeConfirmPass}
        ></input>
        <button type="submit" className="savePasswordButton">
          Send
        </button>
      </form>
      <button className="recoveryCancelButton" onClick={goToLogin}>
        Cancel
      </button>
    </div>
    </>
  );
}

export default RecoveryForm;
