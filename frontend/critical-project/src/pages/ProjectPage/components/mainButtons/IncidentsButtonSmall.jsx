import { useNavigate } from "react-router-dom";
import React from "react";


import { Tooltip } from "@mui/material";
import { RiInputCursorMove } from "react-icons/ri";

function IncidentsButtonSmall({projectId}) {
  const navigate = useNavigate();


  function goToIncidentsPage() {
    navigate(`/incidents/${projectId}`, { replace: true });
  }

  return (
    <Tooltip title="incidents list">
      <div className="projectSmallPageButtonLeft" onClick={goToIncidentsPage}>
        <div className="centeredButtonIcon">
        <RiInputCursorMove />{" "}
        </div>
      </div>
    </Tooltip>
  );
}

export default IncidentsButtonSmall;
