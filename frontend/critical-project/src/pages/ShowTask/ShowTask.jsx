import React, { useEffect, useState, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useStore } from "../../stores/UserStore";
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../translations/index";

import "./ShowTask.css";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { BsCaretDownFill, BsEyeFill } from "react-icons/bs";
import Prerequisite from "./components/Prerequisite";
import EmptyPrerequisite from "./components/EmptyPrerequisite";
import OtherExecutants from "./components/OtherExecutants";
import EmptyExecutants from "./components/EmptyExecutants";
import BackButton from "../../components/BackButton";
import { getProjectTasks } from "../ProjectPage/actions/actions";
import { deleteTask } from "./actions/actions";
import { responseInviteMember } from "../ProjectPage/actions/Proposal_Invitation_Members";
import { getProjectInfo } from "../ProjectPage/actions/actions";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function ShowTask() {
  const navigate = useNavigate();
  const userId = useStore((state) => state.userId);
  const token = useStore((state) => state.token);
  const profileComplete = useStore((state) => state.profileComplete);
  const { projectId } = useParams();
  const { taskId } = useParams();
  const [task, setTask] = useState({});
  const [preceedList, setPreceedLsit] = useState([]);
  const [executorsList, setExecutors] = useState([]);
  const [allTasks, setAllTasks] = useState([]);
  const [reload, setReload] = useState();
  const [responsableId, setResponsable] = useState();
  const [manager, setManager] = useState(false);
  const locale = useStore((state) => state.language);
  const [projManager, setProjManager] = useState();
  const [userResponsible, setUserResponsible] = useState();
  const [projState, setProjState] = useState();
  //--------------------------------------------------

  function goToEditTask() {
    if (task.state === "Finished") {
      toast.error("The task is finished! It can't be edited.", {
        position: toast.POSITION.TOP_LEFT,
        className: "toast-message",
        hideProgressBar: true,
        autoClose: 3000,
      });
    } else {
      console.log(responsableId);
      console.log(userId);
      if (userId === responsableId || manager) {
        navigate(`/project-task-edit/project/${projectId}/task/${taskId}`, {
          replace: true,
        });
      } else {
        toast.error("You have no permition to edit this task.", {
          position: toast.POSITION.TOP_LEFT,
          className: "toast-message",
          hideProgressBar: true,
          autoClose: 3000,
        });
      }
    }
  }

  function goToProjectPage() {
    navigate(`/project-planification/${projectId}`, { replace: true });
    setAllTasks("");
  }

  //--------------------------------------------------

  useEffect(() => {
    if (!userId && profileComplete === false) {
      navigate("/", { replace: true });
    }
    //--------------

    getProjectInfo(token, userId, projectId, navigate).then((response) => {
      let projMembers = response.memberInfo;
      const loggedMember = projMembers.find(
        (member) => member.userId === userId
      );
      setProjState(response.state);
      setProjManager(loggedMember.manager);
    });

    //-----------------

    getProjectTasks(token, userId, projectId, 0, navigate).then((response) => {
      setAllTasks(response);
      let allTasks = response;

      getProjectTasks(token, userId, projectId, taskId, navigate).then(
        (response) => {
          console.log(response[0]);
          setTask(response[0]);

          const uniqueElements = new Set();
          for (let i = 0; i < response[0].preceedTaskList_id.length; i++) {
            let currentElement = response[0].preceedTaskList_id[i];

            for (let j = 0; j < allTasks.length; j++) {
              if (currentElement === allTasks[j].taskId) {
                const a = {
                  title: allTasks[j].title,
                  state: allTasks[j].state,
                  taskId: allTasks[j].taskId,
                };

                uniqueElements.add(JSON.stringify(a));
                setPreceedLsit(
                  Array.from(uniqueElements).map((element) =>
                    JSON.parse(element)
                  )
                );
              }
            }
          }
          setUserResponsible(response[0].userId_responsible);

          const executor_entities = response[0].executorList.map((entity) => {
            if (!entity.includes("#")) {
              return {
                firstname: entity,
                lastName: "- External Entity",
                userId: "external",
              };
            } else {
              const [userId, name] = entity.split("#");
              const [firstname, lastName] = name.split(" ");
              return {
                userId: userId,
                firstname: firstname,
                lastName: lastName,
              };
            }
          });
          setExecutors(executor_entities);
          //setExecutors(response[0].executorList);

          setResponsable(response[0].userId_responsible);
          //verificar se o user é manager do projeto
          for (let i = 0; i < response[0].managerIds.length; i++) {
            if (response[0].managerIds[i] === userId) {
              setManager(true);
            }
          }
        }
      );
    });
    setReload(false);
  }, [reload]);

  function seeOhterTask(taskid) {
    navigate(`/project-task/project/${projectId}/task/${taskid}`, {
      replace: true,
    });
    setReload(true);
    setPreceedLsit("");
    setExecutors("");
  }
  function delete_Task() {
    console.log(task);
    if (task.title === "Project Presentation") {
      toast.error("you can't delete this task.", {
        position: toast.POSITION.TOP_LEFT,
        className: "toast-message",
        hideProgressBar: true,
        autoClose: 3000,
      });
    } else {
      deleteTask(token, userId, projectId, taskId, navigate).then(
        (response) => {
          console.log(response);
          if (typeof response !== "undefined" && response.length !== 0) {
            let tasks;
            for (let i = 0; i < response.length; i++) {
              if (i === 0) {
                tasks = response[i].title + ";";
              } else {
                tasks = tasks + response[i].title + ";";
              }
            }

            toast.error(
              `The selected task preceeds the task(s): ${tasks} You must resolve the conflicts before deleting it.`
              , {
                position: toast.POSITION.TOP_LEFT,
                className: "toast-message",
                hideProgressBar: true,
                autoClose: 3000,
              });
          }
        }
      );
    }
    setTimeout(() => {goToProjectPage()}, 1500);
  }
  function showDeleteButton() {
    if (
      projManager &&
      projState !== "6" &&
      projState !== "7" &&
      projState !== "11" &&
      projState !== "3"
    ) {
      return (
        <button
          id="deleteTask_btn"
          className="showTaskDeleteButton"
          onClick={delete_Task}
        >
          <FormattedMessage id="gen_delete" />
        </button>
      );
    }
  }

  function showEditButton() {
    if (
      projManager &&
      projState !== "6" &&
      projState !== "7" &&
      projState !== "11" &&
      projState !== "3"
    ) {
      return (
        <button
          id="editTask_btn"
          className="showTaskEditButton"
          onClick={goToEditTask}
        >
          <FormattedMessage id="gen_edit" />
        </button>
      );
    } else if (
      userResponsible === userId &&
      projState !== "6" &&
      projState !== "7" &&
      projState !== "11" &&
      projState !== "3"
    ) {
      return (
        <button
          id="editTask_btn"
          className="showTaskEditButton"
          onClick={goToEditTask}
        >
          <FormattedMessage id="gen_edit" />
        </button>
      );
    }
  }
  return (
    <IntlProvider locale={locale} messages={languages[locale]}>
      <ToastContainer />
      <div id="showTaskGeneralContainer">
        <Header pageName={<FormattedMessage id="page_name-show-task" />} />
        <main id="showTaskMain">
          <div className="showTaskContainerSizer">
            <div className="taskInfoMainContainer">
              <div className="showTaskTopBox">
                <table className="showTaskFullWidthGrid">
                  <tbody>
                    <tr>
                      <td className="showTaskLabelCell">
                        <FormattedMessage id="task_task-name" />
                      </td>
                      <td></td>
                      <td className="showTaskLabelCell">
                        <FormattedMessage id="gen_state-caps" />
                      </td>
                    </tr>
                    <tr>
                      <td className="showTaskNameCell">
                        <input
                          className="showTaskNameDisabledInput"
                          type="text"
                          value={task ? task.title : ""}
                          disabled
                        />
                      </td>
                      <td></td>
                      <td className="showTaskStateCell">
                        <input
                          className="showTaskStateDisabledInput"
                          type="text"
                          value={task ? task.state : ""}
                          disabled
                        />
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="showTaskSecondBox">
                <table className="showTaskFullWidthGrid">
                  <tbody>
                    <tr>
                      <td className="showTaskLabelCell">
                        <FormattedMessage id="create_project-description" />
                      </td>
                    </tr>
                    <tr>
                      <td className="showTaskDescriptionCell">
                        <textarea
                          className="showTaskDescriptionDisabledInput"
                          value={task ? task.details : ""}
                          disabled
                        />
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="showTaskThirdBox">
                <table className="showTaskFullWidthGrid">
                  <tbody>
                    <tr>
                      <td className="showTaskLabelCell">
                        <FormattedMessage id="task_task-prerequisites" />
                      </td>
                      <td></td>
                      <td className="showTaskLabelCell">
                        <FormattedMessage id="gen_starting-date-caps" />
                      </td>
                      <td></td>
                      <td className="showTaskLabelCell">
                        <FormattedMessage id="gen_duration-caps" /> (
                        <FormattedMessage id="gen_days" />)
                      </td>
                    </tr>
                    <tr>
                      <td className="showTaskPrerequisitesCell">
                        <div className="showExternalExecutantsCellDisabledInputDiv">
                          <table className="showExternalExecutantsDropdownHeader">
                            <tbody>
                              <tr>
                                <td>
                                  <input type="text" value="show" disabled />
                                </td>
                                <td className="showTaskDropContentIconCell">
                                  <BsEyeFill />
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                        <div className="showTaskOptions">
                          {preceedList && preceedList.length > 0 ? (
                            preceedList.map((task) => (
                              <Prerequisite
                                taskName={task.title}
                                completed={
                                  task.state === "Finished" ? "1" : "0"
                                }
                                onClick={() => seeOhterTask(task.taskId)}
                              />
                            ))
                          ) : (
                            <EmptyPrerequisite />
                          )}
                        </div>
                      </td>
                      <td></td>
                      <td className="showTaskStartingDateCell">
                        <input
                          className="showTaskStartingDateDisabledInput"
                          type="date"
                          disabled
                          value={task ? task.startTime : ""}
                        />
                      </td>
                      <td></td>
                      <td className="showTaskDurationCell">
                        <input
                          className="showTaskDurationDisabledInput"
                          type="number"
                          value={task ? task.duration : ""}
                          disabled
                        />
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="showTaskFourthBox">
                <table className="showTaskFullWidthGrid">
                  <tbody>
                    <tr>
                      <td className="showTaskLabelCell">
                        <FormattedMessage id="gen_responsible" />
                      </td>
                      <td></td>
                      <td className="showTaskLabelCell">
                        <FormattedMessage id="task_other-executants" />
                      </td>
                    </tr>
                    <tr>
                      <td className="showTaskResponsibleCell">
                        <input
                          className="showTaskResponsibleDisabledInput"
                          type="text"
                          value={task ? task.userName : ""}
                          disabled
                        />
                      </td>
                      <td></td>

                      <td className="showExternalExecutantsCell">
                        <div className="showExternalExecutantsCellDisabledInputDiv">
                          <table className="showExternalExecutantsDropdownHeader">
                            <tbody>
                              <tr>
                                <td>
                                  <input type="text" value="show" disabled />
                                </td>
                                <td className="showTaskDropContentIconCell">
                                  <BsEyeFill />
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>

                        <div className="showTaskExternalExecutantOptions">
                          {executorsList && executorsList.length > 0 ? (
                            executorsList.map((execut) => (
                              <OtherExecutants
                                name={execut.firstname + " " + execut.lastName}
                                roleMember={
                                  execut.lastName === "- External Entity"
                                    ? "0"
                                    : "1"
                                }
                              />
                            ))
                          ) : (
                            <EmptyExecutants />
                          )}
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="showTaskButtonsBox">
                <table className="showTaskFullWidthGrid">
                  <tbody>
                    <tr>
                      <td className="showTaskButtonCell">
                        <button
                          className="showTaskBackButton"
                          onClick={goToProjectPage}
                        >
                          <FormattedMessage id="gen_back" />
                        </button>
                        {/* <input
                          className="showTaskBackButton"
                          type="button"
                          value="back"
                          onClick={goToProjectPage}
                        /> */}
                      </td>
                      <td></td>
                      <td className="showTaskButtonCell"></td>
                      <td></td>
                      <td className="showTaskButtonCell">
                        {showDeleteButton()}
                      </td>
                      <td></td>
                      <td className="showTaskButtonCell">{showEditButton()}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </IntlProvider>
  );
}
export default ShowTask;
