import { useParams, useNavigate } from "react-router-dom";
import React, { useEffect, useState } from "react";
import { useStore } from "../../../../stores/UserStore";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { askForParticipation } from "../../actions/askForParticipation";

function UnknownTeamMember(props) {
  const navigate = useNavigate();
  const userId = useStore((state) => state.userId);
  const token = useStore((state) => state.token);
  const profileComplete = useStore((state) => state.profileComplete);
  const contestManager = useStore((state) => state.contestManager);

  function participationsRequest() {
    askForParticipation(token, userId, props.projectId, navigate).then(
      (response) => {
        if (typeof response !== "undefined" && response.status === 200) {
          toast.info("Request sent!", {
            position: toast.POSITION.TOP_LEFT,
            className: "toast-message",
            hideProgressBar: true,
            autoClose: 3000,
          });
        }
      }
    );
  }

  return (
    <>    <ToastContainer />
    <div className="projectInfoBoxTeamMember">
      <div className="joinUsTeamMember">
        <img src={props.photo} alt="teamMember" />
      </div>

      <div className="teamMemberOptions">
        <p className="teamMemberOptionsName" onClick={participationsRequest}>
          ask to join this project
        </p>
      </div>
    </div>
    </>
  );
}
export default UnknownTeamMember;
