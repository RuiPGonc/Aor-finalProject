import React from "react";
import { AiOutlinePlus } from "react-icons/ai";
import Tooltip from "@mui/material/Tooltip";

function PreRequisiteTaskRow(props) {

function addTaskPrerequisite(){
  props.onClick();
}

  return (
    <tr className="editSkillModalSuggestedTableRow">
      <td className="editSkillModalSuggestedNameCell">{props.title}</td>
      <td className="editSkillModalSuggestedIconCell">
        {" "}
        <Tooltip title="add task as prerequisite">
          <div className="editSkillsModalSuggestedIcon">
            <AiOutlinePlus onClick={addTaskPrerequisite}/>
          </div>
        </Tooltip>
      </td>
    </tr>
  );
}

export default PreRequisiteTaskRow;