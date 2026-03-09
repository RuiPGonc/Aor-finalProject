import React from "react";
import { Tooltip } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { FaRegEnvelope } from "react-icons/fa";
import { HiOutlineEnvelope } from "react-icons/hi2";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function ProjectChatboxButtonSmall({projectId}) {
  const navigate = useNavigate();

  function goToProjectChatBox() {
    navigate(`/project-chatbox/${projectId}`, { replace: true });
  }

  return (
    <><ToastContainer />
    <Tooltip title="project chatbox">
      <div className="projectSmallPageButtonCenter" onClick={goToProjectChatBox}>
        <div className="centeredButtonIcon">
          <FaRegEnvelope />{" "}
        </div>
      </div>
    </Tooltip>
    </>
  );
}

export default ProjectChatboxButtonSmall;
