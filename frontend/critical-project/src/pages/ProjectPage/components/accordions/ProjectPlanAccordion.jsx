import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../../../../stores/UserStore";

import Accordion from "react-bootstrap/Accordion";
import { MdOutlineEdit } from "react-icons/md";
import { BsBarChartSteps } from "react-icons/bs";
import { TiDocumentText } from "react-icons/ti";
import ProjectPlanAccordionTask from "./ProjectPlanAccordionTask";
import { Tooltip } from "@mui/material";

function ProjectPlanAccordion({planification,projectId,reload_father,duration,memberType}) {
  const navigate = useNavigate();
  const userId = useStore((state) => state.userId);
  const token = useStore((state) => state.token);
  const profileComplete = useStore((state) => state.profileComplete);
  const contestManager = useStore((state) => state.contestManager);

//---------------------------------------

  function editProjectKeywords(e) {
    e.stopPropagation();
    console.log("EDITS PROJECT KEYWORDS");
  }

  function openGanttChart(e) {
    e.stopPropagation();
    console.log("OPENS GANTT CHART");
  }

  function goToProjectPlanification(e) {
    e.stopPropagation();
    navigate(`/project-planification/${projectId}`, { replace: true });
  }


//---------------------------------------

useEffect(() => {
  if (!userId && profileComplete === false) {
    navigate("/", { replace: true });
  }
  if(memberType==="member" || contestManager){
    document.getElementById('edit_btn').style.display="none";
   }

},[])


  return (
    <div className="accordionContainer">
      <Accordion alwaysOpen>
        <Accordion.Item eventKey="0">
          <Accordion.Header>
            <table className="accordionHeaderTable">
              <tbody>
                <tr>
                  <td className="accordionHeaderPlanificationTitleCell">
                    PLANIFICATION
                  </td>
                  <td className="accordionHeaderPlanificationSubtitleCell">
                    project duration: {duration} days
                  </td>
                  <td className="accordionHeaderIconCell">
                    <BsBarChartSteps  onClick={openGanttChart} />
                  </td>
                  <td className="accordionHeaderIconCell">
                    <Tooltip title="edit planification">
                    <div>
                    <MdOutlineEdit id="edit_btn"  onClick={goToProjectPlanification} />
                    </div>
                    </Tooltip>
                  </td>
                </tr>
              </tbody>
            </table>
          </Accordion.Header>
          <Accordion.Body>
            <div className="accordionBalloonContainer">
              <table className="personalPageProficiencyTable">
                <tbody>
                  <tr>
                    <div className="accordionProjectTaskContainer">
                    {planification? (planification.map((task) => (
                       <ProjectPlanAccordionTask
                       order={task.order}
                       title={task.title}
                       supervisor={task.userName}
                       startingDate={task.startTime}
                       duration={task.duration}
                     />
                        ))):""}

                     
                    </div>
                  </tr>
                </tbody>
              </table>
            </div>
          </Accordion.Body>
        </Accordion.Item>
      </Accordion>
    </div>
  );
}

export default ProjectPlanAccordion;
