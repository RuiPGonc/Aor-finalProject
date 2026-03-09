import React from "react";
import { FaCircle } from "react-icons/fa";
import { TiDocumentText } from "react-icons/ti";
import { BsFileText } from "react-icons/bs";
import Tooltip from "@mui/material/Tooltip";

function CandidatesListRow(props) {

  const clickSeeProj=()=>{
    props.onClick();
  }

  const showAccepted = (value) => {
    if (value === "Approved for Contest" || value === "In Progress" || value==="Finished" || value==="Cancelled") {
        return("accepted")
    }else if(value==="Refused for Contest"){
      return("refused")

    }
  }

  return (
    <tr className="competingProjectsListRow">
      <td className="competingProjectTitleCell">{props.title}</td>
      <td className="competingProjectsRefCell">{props.reference}</td>
      <td className="competingProjectsRefCell">{props.state}</td>
      <td className="competingProjectsIconCell" onClick={clickSeeProj}  >
        <Tooltip title="project details">
          <div>
            <BsFileText />
          </div>
        </Tooltip>
      </td>
      <td className="competingProjectsAcceptanceCell">{showAccepted(props.state)}</td>
    </tr>
  );
}

export default CandidatesListRow;
