import React from "react";
import { Tooltip } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { FaRegEnvelope } from "react-icons/fa";
import { HiOutlineEnvelope } from "react-icons/hi2";

function ProjectChatboxButtonMedium({projectId}) {
  const navigate = useNavigate();

  function goToProjectChatBox() {
    navigate(`/project-chatbox/${projectId}`, { replace: true });
  }
  return (
    <Tooltip title="project chatbox">
      <div className="projectSmallPageButtonRightMedium" onClick={goToProjectChatBox}>
        <div className="centeredButtonIcon">
          <FaRegEnvelope />{" "}
        </div>
      </div>
    </Tooltip>
  );
}

export default ProjectChatboxButtonMedium;
