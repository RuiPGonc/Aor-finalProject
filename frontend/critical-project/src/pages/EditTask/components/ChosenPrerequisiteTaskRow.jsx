import React from "react";
import { AiOutlineMinus } from "react-icons/ai";
import Tooltip from "@mui/material/Tooltip";

function ChosenPrerequisiteTaskRow(props) {

function removePrerequisite() {
    props.onClick()
}

  return (
    <tr className="mySkillsTableRow">
      <td className="mySkillsNameCell">{props.title}</td>
      <td className="mySkillsCategoryCell"></td>
      <td className="mySkillsIconCell">
        {" "}
        <Tooltip title="remove prerequisite">
          <div className="mySkillsRemoveIcon">
            <AiOutlineMinus onClick={removePrerequisite}/>
          </div>
        </Tooltip>
      </td>
    </tr>
  );
}

export default ChosenPrerequisiteTaskRow;