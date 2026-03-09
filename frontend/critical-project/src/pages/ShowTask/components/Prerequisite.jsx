import React from "react";
import { BsCheckLg } from "react-icons/bs";
import { Tooltip } from "@mui/material";

function Prerequisite(props) {
  function checkItemVisibility(value) {
    if (value === "1") {
      return "block";
    } else {
      return "none";
    }
  }

  function seeTask(){
props.onClick();
  }

  return (
    <table className="showTaskOptionsTable">
      <tbody>
        <tr>
          <td className="showTaskOptionsNameCell" onClick={seeTask}>{props.taskName}</td>
          <td className="showTaskOptionsIconCell">
            <Tooltip title="finished">
            <div>
              <BsCheckLg
                style={{ display: checkItemVisibility(props.completed) }}
              />
            </div>
            </Tooltip>
          </td>
        </tr>
      </tbody>
    </table>
  );
}

export default Prerequisite;
