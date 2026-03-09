import React from "react";
import { Tooltip } from "@mui/material";
import { TiDocumentText } from "react-icons/ti";
import { BsFileText } from "react-icons/bs";
import { Navigate, useNavigate } from "react-router-dom";

function ProjectPlanAccordionTask(props) {

  const navigate = useNavigate();

  function goToTaskPage(){
    navigate(`/project-task/project/${props.projectId}/task/${props.taskId}`, { replace: true });
  }

  return (
    <table className="accordionProjectTaskTable">
      <tbody>
        <tr className="accordionProjectTaskTableTopRow">
          <td rowSpan={2} className="accordionProjectTaskTableOrderCell">
            #{props.order}
          </td>
          <td colSpan={7} className="accordionProjectTaskTableNameCell">
            {props.title}
          </td>
          <td rowSpan={2} className="accordionProjectTaskTableIconCell">
            <Tooltip title="see task">
            <div>
              <BsFileText onClick={goToTaskPage}/>
            </div>
            </Tooltip>
          </td>
        </tr>
        <tr className="accordionProjectTaskTableBottomRow">
          <td className="accordionProjectTaskTableManagerCell">
            {props.supervisor}
          </td>
          <td className="accordionProjectTaskTableDateLabelCell">state:</td>
          <td className="accordionProjectTaskTableDurationCell">
          {props.state} 
          </td>
          <td className="accordionProjectTaskTableDateLabelCell">starts:</td>
          <td className="accordionProjectTaskTableDateCell">
            <input type="date" value={props.startingDate} disabled />
          </td>
          <td className="accordionProjectTaskTableDurationLabelCell">lasts:</td>
          <td className="accordionProjectTaskTableDurationCell">
            {props.duration} days
          </td>
        </tr>
      </tbody>
    </table>
  );
}

export default ProjectPlanAccordionTask;
