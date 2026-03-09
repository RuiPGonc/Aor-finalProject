import React from "react";
import { useNavigate, useParams } from "react-router-dom";

import { FaCircle } from "react-icons/fa";
// import { TiDocumentText } from "react-icons/ti";
import Tooltip from "@mui/material/Tooltip";
import { FaTrophy } from "react-icons/fa";
import { BsFileText } from "react-icons/bs";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function ProjectsListRow(props) {
  const navigate = useNavigate();

  function showIcon(value) {
    console.log((value === true && (props.state!=="Cancelled" ||props.state!=="Refused for Contest" ||props.state!=="Finished" )))

    if (value === true ) {
      return (
        <Tooltip title="current project">
          <div>
            <FaCircle id="projectCircleIcon" />
          </div>
        </Tooltip>
      );
    }
  }

  const clickSeeProj = () => {
    props.onClick();
  };

  function goToContestPage() {
    navigate(`/contest-page/${props.winner.contestId}`, { replace: true });
    console.log("Go to contest page!");
  }


  function showWinnerIcon(value) {
    console.log(props.winner)
    if (value) {
      return (
        <Tooltip title={`winner - Contest: ${value.title}`}>
          <div onClick={goToContestPage}>
            <FaTrophy />
          </div>
        </Tooltip>
      );
    }
  }

  return (
    <>    <ToastContainer />
    <tr className="personalPageProjectsListRow">
      <td className="personalPageProjectTitleCell">{props.title}</td>
      <Tooltip title="creation date">
        <td className="personalPageProjectDateCell">{props.date}</td>
      </Tooltip>
      <Tooltip title="state">
        <td className="personalPageProjectStateCell">{props.state}</td>
      </Tooltip>
      <td className="personalPageProjectDetailsWinnerCell">
        {showWinnerIcon(props.winner)}
      </td>
      <td className="findProjectListIconCell" onClick={clickSeeProj}>
        <Tooltip title="project details">
          <div>
            <BsFileText />
          </div>
        </Tooltip>
      </td>
      <td className="personalPageCurrentProjectCell">
        {showIcon(props.current)}
      </td>
    </tr>
    </>

  );
}

export default ProjectsListRow;
