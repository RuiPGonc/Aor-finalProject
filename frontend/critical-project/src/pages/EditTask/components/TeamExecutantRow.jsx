import React from "react";
import { AiOutlinePlus } from "react-icons/ai";
import Tooltip from "@mui/material/Tooltip";

function TeamExecutantRow(props) {

function addTeamExecutant(){
    props.onClick();
}

  return (
    <tr className="editSkillModalSuggestedTableRow">
      <td className="editSkillModalSuggestedNameCell">{props.name}</td>
      <td className="editSkillModalSuggestedIconCell">
        {" "}
        <Tooltip title="add suggested interest">
          <div className="editSkillsModalSuggestedIcon">
            <AiOutlinePlus onClick={addTeamExecutant}/>
          </div>
        </Tooltip>
      </td>
    </tr>
  );
}

export default TeamExecutantRow;