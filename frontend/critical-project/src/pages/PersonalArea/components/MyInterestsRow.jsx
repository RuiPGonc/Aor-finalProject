import React from "react";
import { AiOutlineMinus } from "react-icons/ai";
import Tooltip from "@mui/material/Tooltip";

function MyInterestsRow(props) {

  const clickRemoveInterest=()=>{
    props.onClick();
  }

  return (
    <tr className="mySkillsTableRow">
      <td className="mySkillsNameCell">{props.title}</td>
      <td className="mySkillsCategoryCell"></td>
      <td className="mySkillsIconCell" onClick={clickRemoveInterest}>
        {" "}
        <Tooltip title="remove interest">
          <div className="mySkillsRemoveIcon">
            <AiOutlineMinus />
          </div>
        </Tooltip>
      </td>
    </tr>
  );
}

export default MyInterestsRow;