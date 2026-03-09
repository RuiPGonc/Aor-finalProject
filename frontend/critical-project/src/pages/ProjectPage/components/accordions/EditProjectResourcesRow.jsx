import React from "react";
import { AiOutlineMinus } from "react-icons/ai";
import Tooltip from "@mui/material/Tooltip";

function EditProjectResourcesRow(props) {

  const clickRemoveResource=()=>{
    props.onClick();
  }

  return (
    <tr className="editSkillModalSuggestedTableRow">
      <td className="editSkillModalSuggestedNameCell">{props.title}</td>
      <td className="editSkillModalSuggestedIconCell" onClick={clickRemoveResource}>
        {" "}
        <Tooltip title="remove project resource">
          <div className="editSkillsModalSuggestedIcon">
            <AiOutlineMinus />
          </div>
        </Tooltip>
      </td>
    </tr>
  );
}

export default EditProjectResourcesRow;