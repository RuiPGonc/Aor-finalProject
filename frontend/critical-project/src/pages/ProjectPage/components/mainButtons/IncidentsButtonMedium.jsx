import React from "react";
import { Tooltip } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { RiInputCursorMove } from "react-icons/ri";

function IncidentsButtonMedium({projectId}) {
  const navigate = useNavigate();

  function goToIncidentsPage() {
    navigate(`/incidents/${projectId}`, { replace: true });
  }

  return (
    <Tooltip title="incidents list">
      <div className="projectSmallPageButtonLeftMedium" onClick={goToIncidentsPage}>
        <div className="centeredButtonIcon">
        <RiInputCursorMove />{" "}
        </div>
      </div>
    </Tooltip>
  );
}

export default IncidentsButtonMedium;
