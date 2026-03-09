import React from "react";
import { AiOutlinePlus } from "react-icons/ai";
import Tooltip from "@mui/material/Tooltip";

function SuggestedInterestsRow(props) {

  const cliclAddInterest=()=>{
    props.onClick();
  }

  return (
    <tr className="editSkillModalSuggestedTableRow">
      <td className="editSkillModalSuggestedNameCell">{props.title}</td>
      <td className="editSkillModalSuggestedIconCell"
      onClick={cliclAddInterest} >
        {" "}
        <Tooltip title="add suggested interest">
          <div className="editSkillsModalSuggestedIcon">
            <AiOutlinePlus />
          </div>
        </Tooltip>
      </td>
    </tr>
  );
}

export default SuggestedInterestsRow;