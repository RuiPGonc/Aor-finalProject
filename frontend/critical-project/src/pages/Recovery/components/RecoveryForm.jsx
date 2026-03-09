import React, { useEffect, useState } from "react";
import { sendRecoveryLink } from "../actions/sendRecoveryLink";
import { useNavigate } from "react-router-dom";
import { useScrollTrigger } from "@mui/material";
import { responseInviteMember } from "../../ProjectPage/actions/Proposal_Invitation_Members";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function RecoveryForm() {
  const navigate = useNavigate();
  const [email, setEmail] = useState();

  const handleSubmit = async (event) => {
    event.preventDefault();
    console.log(email.email_);
    sendRecoveryLink(email.email_, navigate).then((response) => {
      if (typeof response !== "undefined" && response.status === 200) {
        toast.info("Recovery link sent to user email." , {
          position: toast.POSITION.TOP_LEFT,
          className: "toast-message",
          hideProgressBar: true,
          autoClose: 3000,
        });
        setTimeout(() => {navigate("/", { replace: true });}, 2500);
      }
    });
  };

  const handleChange = (e) => {
    const email_ = e.target.value;
    setEmail((prev) => ({ ...prev, email_ }));
  };

  const goToLogin = () => {
    navigate("/", { replace: true });
  };

  return (
    <><ToastContainer />
    <div className="loginForm">
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="email"
          required
          onChange={handleChange}
        ></input>
        <button type="submit" className="sendButton">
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
