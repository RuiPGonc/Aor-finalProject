import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../../../../stores/UserStore";
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../../../translations/index";

import Accordion from "react-bootstrap/Accordion";
import { MdOutlineEdit, MdClose } from "react-icons/md";
import { BsBarChartSteps } from "react-icons/bs";
import ProjectPlanAccordionTask from "./ProjectPlanAccordionTask";
import { Tooltip } from "@mui/material";
import Modal from "react-bootstrap/Modal";
import {
  Gantt,
  Task,
  EventOption,
  StylingOption,
  ViewMode,
  DisplayOption,
} from "gantt-task-react";
import "gantt-task-react/dist/index.css";
//import { initTasks } from "../../GantChartHelper";
import { getProjectInfo, getProjectTasks } from "../../actions/actions";
import { BsCaretDownFill, BsEyeFill } from "react-icons/bs";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function ProjectPlanAccordionGantt_({
  projectId,
  reload_father,
  duration,
  title,
  memberType,
  state,
}) {
  const [show, setShow] = useState(false);
  // const [tasks, setTasks] = useState(initTasks());
  const navigate = useNavigate();
  const userId = useStore((state) => state.userId);
  const token = useStore((state) => state.token);
  const profileComplete = useStore((state) => state.profileComplete);
  const [allTasks, setAllTasks] = useState([]);
  const contestManager = useStore((state) => state.contestManager);
  const locale = useStore((state) => state.language);


  //---------------------------------------

  const handleExpanderClick = (task) => {
    setAllTasks(allTasks.map((t) => (t.id === task.id ? task : t)));
    console.log("On expander click Id:" + task.id);
  };

  function handleShow(e) {
    e.stopPropagation();

    setShow(true);
  }

  const handleClose = () => {
    console.log("CLOSE MODAL");
    setShow(false);
    //setAllTasks([])
    //setPlanification([])
  };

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
  const [firstTaskDate, setFirstTaskDate] = useState();
  const [planification, setPlanification] = useState([]);
  const [unique_Tasks, setUniqueTasks] = useState([]);

  useEffect(() => {
    if (!userId && profileComplete === false) {
      navigate("/", { replace: true });
    }

    console.log(memberType);
    console.log(state);
    if (state==="6") {
      document.getElementById("planif_btn").style.display = "block";
      document.getElementById("edit_btn").style.display = "none";
    } else {
      document.getElementById("planif_btn").style.display = "none";
    }
    console.log(state);
    if (state === "11" || state==="3" ||  state==="7" || contestManager) {
      document.getElementById("edit_btn").style.display = "none";
    }
    let first_date;
    getProjectInfo(token, userId, projectId, navigate).then((response) => {
      first_date = response.startTasksDate.split("T")[0];
      setFirstTaskDate(first_date);
    });
    
    getProjectTasks(token, userId, projectId, 0, navigate).then((response) => {
      setPlanification(response);
 
      console.log(response);

 
    if (typeof response !== "undefined") {
      //barra de projeto no Gantt
      if (first_date) {
        console.log(first_date);
        const creatrion_Time = new Date(first_date);
        const endTimeProj = new Date(creatrion_Time.getTime());
        endTimeProj.setDate(creatrion_Time.getDate() + duration);
console.log(endTimeProj)
        const project = {
          start: new Date(first_date),
          startingDate: String(first_date),
          end: endTimeProj,
          endingDate: String(endTimeProj),
          name: title,
          id: "project",
          responsible: userId,
          type: "project",
          hideChildren: false,
          displayOrder: 1,
        };
        setAllTasks((prevAllTasks) => [...prevAllTasks, project]);
        //console.log(project)
      }
    
      //tarefas no gantt chart
      const uniqueTasks = [
        ...new Set(response.map((task) => task.taskId)),
      ].map((taskId) => {


        const task = response.find((task) => task.taskId === taskId);

        const startTime = new Date(task.startTime);
        const endTime = new Date(startTime.getTime());
        endTime.setDate(startTime.getDate() + task.duration);
        console.log(new Date(endTime).toISOString().split('T')[0]);
        //  endingDate: String(endTime),
        return {
          start: new Date(task.startTime),
          startingDate: String(task.startTime),
          end:  (endTime),
          endingDate: String(new Date(endTime).toISOString().split('T')[0]),

          name: task.title + " -> " + task.userName,
          id: task.taskId,
          responsible: task.userId_responsible,
          dependencies: task.preceedTaskList_id,
          type: "task",
          hideChildren: false,
          displayOrder: task.order + 1,
        };
      });

      setAllTasks((prevAllTasks) => {
       return [...prevAllTasks, ...uniqueTasks]
      });
    

      console.log(uniqueTasks)
      setUniqueTasks(uniqueTasks);
    
  }
})
}, [ duration]);


  return (
    <IntlProvider locale={locale} messages={languages[locale]}>
      <ToastContainer />
    <div>
      <div className="accordionContainer">
        <Accordion alwaysOpen>
          <Accordion.Item eventKey="0">
            <Accordion.Header>
              <table className="accordionHeaderTable">
                <tbody>
                  <tr>
                    <td className="accordionHeaderPlanificationTitleCell">
                    <FormattedMessage id="project_planification-title" />
                    </td>
                    <td className="accordionHeaderPlanificationSubtitleCell">
                    <FormattedMessage id="project_planification-duration" /> {duration} <FormattedMessage id="gen_days" />
                    </td>
                    <td className="accordionHeaderIconCell">
                      <BsBarChartSteps onClick={handleShow} />
                    </td>
                    <td className="accordionHeaderIconCell">
                      <Tooltip title="edit planification">
                        <div>
                          <MdOutlineEdit
                            id="edit_btn"
                            onClick={goToProjectPlanification}
                          />
                        </div>
                      </Tooltip>
                      <Tooltip title="see planification">
                        <div>
                          <BsEyeFill
                            id="planif_btn"
                            onClick={goToProjectPlanification}
                          />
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
                        {planification
                          ? planification.map((task) => (
                              <ProjectPlanAccordionTask
                                projectId={projectId}
                                taskId={task.taskId}
                                order={task.order}
                                title={task.title}
                                state={task.state}
                                supervisor={task.userName}
                                startingDate={task.startTime}
                                duration={task.duration}
                              />
                            ))
                          : ""}
                      </div>
                    </tr>
                  </tbody>
                </table>
              </div>
            </Accordion.Body>
          </Accordion.Item>
        </Accordion>
      </div>

      {/* --- MODAL --- */}
      <div>
       {unique_Tasks.length>0 && <Modal
          contentClassName="modalBox"
          className="ganttChartModal"
          show={show}
          size="xl"
          centered
          // onHide={handleClose}
        >
          <div className="ganttChartContainerTitle">{title} - <FormattedMessage id="project_planification-diagram-title" /></div>
          <div className="ganttChartContainerSubtitle">
          <FormattedMessage id="gen_duration-caps" /> {duration} <FormattedMessage id="gen_days-caps" />
          </div>
          <div className="modalCloseButtonX">
            <MdClose onClick={handleClose} />
          </div>
          <div className="ganttChartContainer">
             {
            planification && duration>0 && <Gantt
                tasks={unique_Tasks}
                headerHeight={30}
                rowHeight={40}
                barCornerRadius={0}
                barFill={50}
                barBackgroundColor="#8fafd4"
                projectBackgroundColor="#F2B263"
                fontFamily="Be Vietnam Pro, sans-serif;"
                fontSize="0.7vw"
                todayColor="#D9D9D9"
                onExpanderClick={handleExpanderClick}
              />
            }
          </div>
        </Modal>}
      </div>
    </div>
    </IntlProvider>
  );
}

export default ProjectPlanAccordionGantt_;
