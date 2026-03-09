import React from "react";
import { AiOutlineMinus } from "react-icons/ai";
import Tooltip from "@mui/material/Tooltip";

function SelectedExecutantRow(props) {

function removeExecutant() {
    props.onClick()
}

  return (
    <tr className="mySkillsTableRow">
      <td className="mySkillsNameCell">{props.name}</td>
      <td className="mySkillsCategoryCell"></td>
      <td className="mySkillsIconCell">
        {" "}
        <Tooltip title="remove prerequisite">
          <div className="mySkillsRemoveIcon">
            <AiOutlineMinus onClick={removeExecutant}/>
          </div>
        </Tooltip>
      </td>
    </tr>
  );
}

export default SelectedExecutantRow;