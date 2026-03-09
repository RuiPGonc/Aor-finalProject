import React from "react";
import { RiTeamFill, RiUserReceived2Line } from "react-icons/ri";
import { Tooltip } from "@mui/material";

function OtherExecutants(props) {

  function showIcon(value) {
    if (value === "1") {
      return <Tooltip title="team member"><div><RiTeamFill /></div></Tooltip>;
    } else {
      return <Tooltip title="external member"><div><RiUserReceived2Line /></div></Tooltip>;
    }
  }

  return(
    <table className="showTaskOptionsTable">
      <tbody>
        <tr>
          <td className="showTaskExternalExecutantName">{props.name}</td>
          <td className="showTaskOptionsIconCell">
            <div>
              {showIcon(props.roleMember)}
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  ) 
}

export default OtherExecutants;
