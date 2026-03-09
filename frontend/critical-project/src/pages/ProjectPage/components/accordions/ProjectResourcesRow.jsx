import React from "react";
import { AiOutlineMinus } from "react-icons/ai";
import Tooltip from "@mui/material/Tooltip";

function ProjectResourcesRow(props) {
  return (
    <tr className="editSkillModalSuggestedTableRow">
      <td className="editSkillModalSuggestedNameCell">{props.title}</td>
      <td className="editSkillModalSuggestedIconCell">
        {" "}
        <Tooltip title="add suggested skill">
          <div className="editSkillsModalSuggestedIcon">
            <AiOutlineMinus />
          </div>
        </Tooltip>
      </td>
    </tr>
  );
}

export default ProjectResourcesRow;