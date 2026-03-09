import React, { useEffect, useState, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useStore } from "../../stores/UserStore";
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../translations/index";

import "./ProjectPlanification.css";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import BackButton from "../../components/BackButton";
import BackButtonContestManager from "../../components/BackButtonContestManager";
import ProjectPlanAccordionTask from "../ProjectPage/components/accordions/ProjectPlanAccordionTask";
import { getProjectTasks } from "../ProjectPage/actions/actions";
import { getProjectInfo } from "../ProjectPage/actions/actions";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function ProjectPlanification() {
  const navigate = useNavigate();
  const userId = useStore((state) => state.userId);
  const token = useStore((state) => state.token);
  const profileComplete = useStore((state) => state.profileComplete);
  const logsContainerRef = useRef(null);
  const [taskList, setTaskList] = useState([]);
  const [duration, setDuration] = useState();
  const [members, setMembers] = useState([]);
  const contestManager = useStore((state) => state.contestManager);
  const locale = useStore((state) => state.language);

  const { projectId } = useParams();

  useEffect(() => {
    if (!userId && profileComplete === false) {
      navigate("/", { replace: true });
    }
    getProjectTasks(token, userId, projectId, 0, navigate).then((response) => {
      setTaskList(response);
      //getProjectDuration(response)
    });
    getProjectInfo(token, userId, projectId, navigate).then((response) => {
      setDuration(response.duration);
      console.log(response);
      let projMembers = response.memberInfo;
      const loggedMember = projMembers.find(
        (member) => member.userId === userId
      );
  
      if ((loggedMember && !loggedMember.manager) || contestManager   ||  (response.state === "7" || response.state === "6" || response.state === "11" ||  response.state === "3")) {
        document.getElementById("addTask_btn").style.display = "none";
      }
    });
  }, []);

  function getProjectDuration(tasks) {
    if (tasks && tasks.length > 0) {
      let duration = 0;
      for (let i = 0; i < tasks.length; i++) {
        duration += tasks[i].duration;
      }
      setDuration(duration);
    }
  }

  function goToAddTask() {
    navigate(`/project-task-create/${projectId}`, { replace: true });
    setTaskList("");
    setDuration("");
    setTaskList("");
  }

  return (
    <IntlProvider locale={locale} messages={languages[locale]}>
            <ToastContainer />

      <div id="projectPlanificationGeneralContainer">
        <Header pageName={<FormattedMessage id="page_name-planification" />} />
        <main id="projectPlanificationMain">
          {contestManager ? (
            <BackButtonContestManager route={`/project-page/${projectId}&`} />
          ) : (
            <BackButton route={`/project-page/${projectId}&`} />
          )}

          <div className="tasksContainerSizer">
            <div className="incidentsInfoMainContainer">
              <div className="logEntryBox" ref={logsContainerRef}>
                <table className="accordionHeaderTable">
                  <tbody>
                    <tr>
                      <td className="accordionHeaderPlanificationTitleCell">
                        <FormattedMessage id="project_planification-title" />
                      </td>
                      <td className="projectPlanificationDurationCell">
                        <FormattedMessage id="task_planification-duration" />{" "}
                        {duration} <FormattedMessage id="gen_days" />
                      </td>
                    </tr>
                  </tbody>
                </table>
                {taskList
                  ? taskList.map((task) => (
                      <ProjectPlanAccordionTask
                        order={task.order}
                        title={task.title}
                        supervisor={task.userName}
                        startingDate={task.startTime}
                        duration={task.duration}
                        taskId={task.taskId}
                        projectId={projectId}
                        state={task.state}
                      />
                    ))
                  : ""}
              </div>

              <table className="addTaskBox">
                <tbody>
                  <tr>
                    <td className="newLogInputCell">
                      <button id="addTask_btn" onClick={goToAddTask}>
                        <FormattedMessage id="task_add-task" />
                      </button>
                      {/* <input
                        id="addTask_btn"
                        type="button"
                        value="addtask"
                        onClick={goToAddTask}
                      /> */}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </IntlProvider>
  );
}
export default ProjectPlanification;
