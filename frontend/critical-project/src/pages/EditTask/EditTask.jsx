import React, { useEffect, useState, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useStore } from "../../stores/UserStore";
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../translations/index";

import Modal from "react-bootstrap/Modal";
import "./EditTask.css";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { BsCaretDownFill, BsEyeFill } from "react-icons/bs";
import { MdOutlineEdit, MdClose } from "react-icons/md";
import Prerequisite from "../ShowTask/components/Prerequisite";
import EmptyPrerequisite from "../ShowTask/components/EmptyPrerequisite";
import OtherExecutants from "../ShowTask/components/OtherExecutants";
import Form from "react-bootstrap/Form";
import { Tooltip } from "@mui/material";
import PreRequisiteTaskRow from "./components/PreRequisiteTaskRow";
import ChosenPrerequisiteTaskRow from "./components/ChosenPrerequisiteTaskRow";
import TeamExecutantRow from "./components/TeamExecutantRow";
import AddExternalExecutantForm from "./components/AddExternalExecutantForm";
import { performEditTask } from "./actions/performEditTask";
import SelectedExecutantRow from "./components/SelectedExecutantRow";
import EmptyExecutants from "../ShowTask/components/EmptyExecutants";
import BackButton from "../../components/BackButton";
import {
  getProjectTasks,
  getProjectMembers,
} from "../ProjectPage/actions/actions";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function EditTask() {
  const userId = useStore((state) => state.userId);
  const token = useStore((state) => state.token);
  const profileComplete = useStore((state) => state.profileComplete);
  const navigate = useNavigate();
  const { projectId } = useParams();
  const { taskId } = useParams();
  const [task, setTask] = useState({});
  const [reload, setReload] = useState();
  const [preceedList, setPreceedLsit] = useState([]);
  const [executorsList, setExecutors] = useState([]);
  const [manager, setManager] = useState(false);
  const [projMembers, setAllMembers] = useState([]);
  const [respList, setRespList] = useState([]);
  const [responsableId, setResponsable] = useState();
  const [responsab, setResp] = useState();
  const [projectTasks, setProjectTasks] = useState([]);
  const [taskState, setTaskState] = useState();
  const locale = useStore((state) => state.language);

  //--------------------------------------
  const [showA, setShowA] = useState(false);
  const [showB, setShowB] = useState(false);
  const [showAlert, setShowAlert] = useState(false);

  const handleShowAlert = () => setShowAlert(true);
  function handleShowA(e) {
    e.stopPropagation();
    setShowA(true);
  }
  function handleShowB(e) {
    e.stopPropagation();
    setShowB(true);
  }
  // const handleCloseA = () => {
  //   console.log("CLOSE MODAL");
  //   setShowA(false);
  // };
  // const handleCloseB = () => {
  //   console.log("CLOSE MODAL");
  //   setShowB(false);
  // };
  const handleCloseAlert = () => {
    setShowAlert(false);
    setShowA(false);
    setShowB(false);
  };

  function goToProjectTask() {
    navigate(`/project-planification/${projectId}`, { replace: true });
  }
  const [inputs, setInputs] = useState({});

  const handleChange = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setInputs((values) => ({ ...values, [name]: value }));

    //se mudar o responsável pela task
    if (name === "responsible") {
      // if (typeof inputs.responsible !== "undefined") {

      console.log(responsab);

      const newLst = [...projMembers, ...responsab];

      console.log(newLst);
      const user_id = Number(value);
      const newResp = newLst.find((item) => {
        return item.userId === user_id;
      });
      console.log(newResp);
      setResp([newResp]);

      const newList_Team = newLst.filter((item) => {
        return item.userId !== user_id;
      });
      setAllMembers(newList_Team);
      console.log(newList_Team);

      //    }else{
      //     console.log(value)
      //    const user_id = Number(value);
      //    const newResp = projMembers.find((item) => {
      //      return item.userId === user_id;
      //    });
      //    setResp(newResp);

      //    const newList_Team = projMembers.filter((item) => {
      //      return item.userId !== user_id;
      //    });
      //    setAllMembers(newList_Team);
      //    console.log(newList_Team);
      //  }
    }
  };
  //--------------------------------------

  useEffect(() => {
    if (!userId && profileComplete === false) {
      navigate("/", { replace: true });
    }
    getProjectTasks(token, userId, projectId, 0, navigate).then((response) => {
      //setAllTasks(response);
      let allTasks = response;
      console.log(response);

      getProjectTasks(token, userId, projectId, taskId, navigate).then(
        (response) => {
          console.log(response[0]);
          setTask(response[0]);

          if (response[0].state === "Finished") {
            toast.error("The task is finished! It can't be edited.", {
              position: toast.POSITION.TOP_LEFT,
              className: "toast-message",
              hideProgressBar: true,
              autoClose: 3000,
            });
            goToProjectTask();
          }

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

          //-----------filtrar a lsita de tarefas sem tasks repetidas, inclusivamente a task que está a ser editada
          const taskIdsToRemove = response[0].preceedTaskList_id;
          // Filtra a lista allTasks para remover os elementos com os taskId iguais
          const filteredTasks = allTasks.filter(
            (task) => !taskIdsToRemove.includes(task.taskId)
          );
          const filteredTasks2 = filteredTasks.filter(
            (task) => !taskId.includes(task.taskId)
          );

          setProjectTasks(filteredTasks2);
          //-------------------

          const executor_entities = response[0].executorList.map((entity) => {
            if (!entity.includes("#")) {
              return {
                firstname: entity,
                lastName: "- External Entity",
                userId: 0,
              };
            } else {
              const [userId, name] = entity.split("#");
              const [firstname, lastName] = name.split(" ");

              const obj_user = new Object({
                userId: userId,
                firstname: firstname,
                lastName: lastName,
              });
              return obj_user;
            }
          });
          setExecutors(executor_entities);
          console.log(executor_entities);
          // setExecutors(response[0].executorList);

          console.log(response[0].executorList);
          setResponsable(response[0].userId_responsible);
          let userId_resp = response[0].userId_responsible;
          console.log(userId_resp);

          //verificar se o user é manager do projeto
          let manager;
          for (let i = 0; i < response[0].managerIds.length; i++) {
            if (response[0].managerIds[i] === userId) {
              setManager(true);
              manager = true;
            }
          }

          if (userId_resp != userId && !manager) {
            toast.error("You have no permitions to edit this task!", {
              position: toast.POSITION.TOP_LEFT,
              className: "toast-message",
              hideProgressBar: true,
              autoClose: 3000,
            });
            goToProjectTask();
          } else if (userId_resp === userId && !manager) {
            let userType = "responsible";
            disableItems(userType);
          }
          //membros do projeto ------------------
          getProjectMembers(token, userId, projectId, navigate).then(
            (response) => {
              //   console.log(response)
              //limpar da lista o user responsavel
              const novaLista = response.filter(
                (user) => user.userId !== userId_resp
              );
              //    console.log(novaLista)
              //limpar da lista users que façam parte da lista de executores
              const novaLista2 = novaLista.filter((element) => {
                return executor_entities.some(
                  (executor) => executor.userId === element.userId
                );
              });
              console.log(novaLista2);
              setAllMembers(novaLista2);

              //limpar a lista de repsonsáveis de users que façam parte da lista de executores
              console.log(response);
              console.log(executor_entities);

              const novaLista3 = response.filter((resp) => {
                return executor_entities.some(
                  (executor) => executor.userId == resp.userId
                );
              });

              //nova tentativa de definir a lsita de executores com o user como entidade completa
              const newExect = [...executor_entities, ...novaLista3];
              console.log(newExect);
              const uniqueExect = newExect.filter((item, index, self) => {
                return (
                  self.findIndex((el) => el.userId === Number(item.userId)) ===
                  index
                );
              });
              console.log(uniqueExect);
              setExecutors(uniqueExect);

              // console.log(novaLista3)
              const novaListaResp = response.filter((resp) => {
                return executor_entities.some(
                  (executor) => executor.userId !== resp.userId
                );
              });
              const novaListaResp2 = novaListaResp.filter((resp) => {
                return uniqueExect.some(
                  (executor) => executor.userId === resp.userId
                );
              });
              console.log(novaListaResp2);

              const respsonabel_user = response.filter(
                (user) => user.userId === userId_resp
              );
              console.log(respsonabel_user);
              setResp(respsonabel_user);

              const xxx = [...novaLista2, ...respsonabel_user];
              setRespList(xxx);
              console.log(xxx);
            }
          );
        }
      );
    });

    setReload(false);
  }, [reload]);

  function disableItems(type_user) {
    if (type_user === "responsible") {
      document.getElementById("title_form").disabled = true;
      document.getElementById("details_form").disabled = true;
      document.getElementById("comp_edit").style.display = "none";
      document.getElementById("comp2_edit").style.display = "none";
      document.getElementById("startTime_form").disabled = true;
      document.getElementById("duration_form").disabled = true;
      document.getElementById("responsible_form").disabled = true;
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    console.log(inputs);

    let executList = [];
    if (executorsList.length > 0) {
      executList = executorsList.map((entity) => {
        if (entity.lastName === "- External Entity") {
          return entity.firstname;
        } else {
          return "userId#" + entity.userId;
        }
      });
    }
    let preceedList_toObject = [];
    if (preceedList.length > 0) {
      preceedList_toObject = preceedList.map((task) => {
        return task.taskId;
      });
    }

    let newState;
    if (inputs.state) {
      newState = inputs.state;
    } else {
      newState = task.state;
    }

    const obj_toFetch = {
      title: inputs.title ? inputs.title : task.title,
      startTime: inputs.startTime ? inputs.startTime : task.startTime,
      details: inputs.details ? inputs.details : task.details,
      duration: inputs.duration ? inputs.duration : task.duration,
      userId_responsible: responsab ? responsab[0].userId : task.responsible,
      state: newState,
      projectId: projectId,
      preceedTaskList_id: preceedList_toObject,
      executorList: executList,
    };
    console.log(obj_toFetch);
    performEditTask(token, userId, projectId, taskId, obj_toFetch, navigate);
    setInputs("");
    goToProjectTask();
  };

  function seeOhterTask(taskid) {
    navigate(`/project-task/project/${projectId}/task/${taskid}`, {
      replace: true,
    });
    setReload(true);
    setPreceedLsit("");
    setExecutors("");
  }

  function addTeamMember(user) {
    console.log("addMember");
    console.log(user);
    const newExect = [...executorsList, user];
    console.log("Executors List - add Team Member");
    console.log(newExect);
    setExecutors(newExect);

    console.log(projMembers);
    const newList_Team = projMembers.filter((item) => {
      console.log(item);
      return item !== user;
    });
    setAllMembers(newList_Team);
    console.log("new Team Lsit");
    console.log(newList_Team);
    console.log(newList_Team.length);

    const newResp_List = respList.filter((item) => item !== user);
    setRespList(newResp_List);
    console.log("new Resp List");
    console.log(newResp_List);
    //setReload(true)
  }

  function removeExecutant(user) {
    const novaLista = executorsList.filter((item) => item !== user);

    setExecutors(novaLista);

    if (user.lastName !== "- External Entity") {
      const newList = [...projMembers, user];
      setAllMembers(newList);

      const newResList = [...respList, user];
      setRespList(newResList);
      //console.log(newResList)
    }
  }

  function addExternalExecutor(entity) {
    const newEx = [...executorsList, entity];
    setExecutors(newEx);

    //setReload(true)
  }

  function addPreRequisiteTask(Task) {
    const newList = [...preceedList, Task];
    setPreceedLsit(newList);

    const newList_TaskList = projectTasks.filter((item) => item !== Task);
    setProjectTasks(newList_TaskList);
    // setReload(true)
  }
  function removePreceedList(Task) {
    const novaLista = preceedList.filter((item) => item !== Task);
    setPreceedLsit(novaLista);

    const newList = [...projectTasks, Task];
    setProjectTasks(newList);
    // setReload(true)
  }

  return (
    <>
      <ToastContainer />
      <IntlProvider locale={locale} messages={languages[locale]}>
        <div id="showTaskGeneralContainer">
          <Header pageName="EDIT PROJECT TASK" />
          <main id="showTaskMain">
            <form onSubmit={handleSubmit}>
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
                              onChange={handleChange}
                              id="title_form"
                              name="title"
                              className="showTaskNameEnabledInput"
                              type="text"
                              value={inputs.title ? inputs.title : task.title}
                            />
                          </td>
                          <td></td>
                          <td className="showTaskStateCell">
                            <Form.Select
                              className="showTaskResponsibleEnabledSelect"
                              onChange={handleChange}
                              name="state"
                              value={inputs.state ? inputs.state : task.state}
                            >
                              <option value="Planned">Planned</option>
                              <option value="In Progress">In Progress</option>
                              <option value="Finished">Finished</option>
                            </Form.Select>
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
                              onChange={handleChange}
                              name="details"
                              id="details_form"
                              className="showTaskDescriptionEnabledInput"
                              value={
                                inputs.details ? inputs.details : task.details
                              }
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
                          <td className="showTaskLabelIconCell">
                            <Tooltip title="edit prerequisites">
                              <div>
                                <MdOutlineEdit
                                  id="comp_edit"
                                  onClick={handleShowA}
                                />
                              </div>
                            </Tooltip>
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
                          <td colSpan={2} className="showTaskPrerequisitesCell">
                            <div className="showExternalExecutantsCellEnabledInputDiv">
                              <table className="showExternalExecutantsDropdownHeader">
                                <tbody>
                                  <tr>
                                    <td>
                                      <input
                                        type="text"
                                        value="show"
                                        disabled
                                      />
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
                              onChange={handleChange}
                              name="startTime"
                              className="showTaskStartingDateEnabledInput"
                              type="date"
                              id="startTime_form"
                              value={
                                inputs.startTime
                                  ? inputs.startTime
                                  : task.startTime
                              }
                            />
                          </td>
                          <td></td>
                          <td className="showTaskDurationCell">
                            <input
                              onChange={handleChange}
                              name="duration"
                              className="showTaskDurationEnabledInput"
                              type="number"
                              id="duration_form"
                              min={"1"}
                              value={
                                inputs.duration
                                  ? inputs.duration
                                  : task.duration
                              }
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
                          <td className="showTaskLabelIconCell">
                            <Tooltip title="edit executants">
                              <div>
                                <MdOutlineEdit
                                  id="comp2_edit"
                                  onClick={handleShowB}
                                />
                              </div>
                            </Tooltip>
                          </td>
                        </tr>
                        <tr>
                          <td className="showTaskResponsibleCell">
                            <Form.Select
                              className="showTaskResponsibleEnabledSelect"
                              onChange={handleChange}
                              name="responsible"
                              id="responsible_form"
                              value={
                                inputs.responsible
                                  ? inputs.responsible
                                  : responsableId
                              }
                            >
                              <option disabled>Responsible's Name</option>
                              {respList
                                ? respList.map((member) => (
                                    <option value={member.userId}>
                                      {member.firstname + " " + member.lastName}
                                    </option>
                                  ))
                                : ""}
                            </Form.Select>
                          </td>
                          <td></td>
                          <td
                            colSpan={2}
                            className="showExternalExecutantsCell"
                          >
                            <div className="showExternalExecutantsCellEnabledInputDiv">
                              <table className="showExternalExecutantsDropdownHeader">
                                <tbody>
                                  <tr>
                                    <td>
                                      <input
                                        type="text"
                                        value="show"
                                        disabled
                                      />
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
                                executorsList.map((member) => (
                                  <OtherExecutants
                                    name={
                                      member.firstname + " " + member.lastName
                                    }
                                    roleMember={
                                      member.lastName === "- External Entity"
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
                              onClick={goToProjectTask}
                            >
                              <FormattedMessage id="gen_cancel" />
                            </button>
                            {/* <input
                            className="showTaskBackButton"
                            type="button"
                            value="cancel"
                            onClick={goToProjectTask}
                          /> */}
                          </td>
                          <td></td>
                          <td className="showTaskButtonCell"></td>
                          <td className="editTaskSaveButtonCell">
                            <input
                              className="editTaskSaveButton"
                              type="submit"
                              value="Save Changes"
                            />
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </form>

            {/* --- PREREQUISITES MODAL --- */}
            <div>
              <Modal
                contentClassName="modalBox"
                className="editSkillModal "
                show={showA}
                size="lg"
                centered
                // onHide={handleClose}
              >
                <div className="editSkillModalTableTitle">
                  <FormattedMessage id="task_task-edit-prerequisites" />
                </div>

                <div className="mySkillsDiv">
                  <div className="editSkillModalLabel">
                    <FormattedMessage id="task_selected-prerequisites" />
                  </div>
                  <div className="mySkillsTableDiv">
                    <table className="mySkillsTable">
                      <tbody>
                        {preceedList && preceedList.length > 0 ? (
                          preceedList.map((task) => (
                            <ChosenPrerequisiteTaskRow
                              title={task.title}
                              onClick={() => removePreceedList(task)}
                            />
                          ))
                        ) : (
                          <FormattedMessage id="task_no-prerequisites" />
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="addNewSkillDiv">
                  <div className="editSkillModalLabel">
                    <FormattedMessage id="task_add-prerequisites" />
                  </div>
                  <div className="editSkillSelectCategoryDiv"></div>

                  <div className="editSkillSuggestedTableDiv">
                    <table className="editSkillModalSuggestedTable">
                      <tbody>
                        <tr>
                          <th colSpan={2}>
                            <FormattedMessage id="task_prerequisite-task" />
                          </th>
                        </tr>
                        {projectTasks && projectTasks.length > 0 ? (
                          projectTasks.map((task) => (
                            <PreRequisiteTaskRow
                              title={task.title}
                              onClick={() => addPreRequisiteTask(task)}
                            />
                          ))
                        ) : (
                          <tr className="editSkillModalSuggestedTableRow">
                            <td className="editSkillModalSuggestedNameCell">
                              <FormattedMessage id="task_no-tasks" />
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                <div>
                  <button
                    className="modalFullCloseButton"
                    onClick={handleShowAlert}
                  >
                    <FormattedMessage id="gen_close" />
                  </button>
                  {/* <input
                  className="modalFullCloseButton"
                  type="button"
                  value="close"
                  onClick={handleShowAlert}
                /> */}
                </div>
              </Modal>
            </div>

            {/* --- EXECUTANTS MODAL --- */}
            <div>
              <Modal
                contentClassName="modalBox"
                className="editSkillModal "
                show={showB}
                size="lg"
                centered
                // onHide={handleClose}
              >
                <div className="editSkillModalTableTitle">
                  <FormattedMessage id="task_edit-executants" />
                </div>
                {/* <div className="modalCloseButtonX">
              <MdClose onClick={handleCloseB} />
            </div> */}
                <div className="mySkillsDiv">
                  <div className="editSkillModalLabel">
                    <FormattedMessage id="task_selected-executants" />
                  </div>
                  <div className="mySkillsTableDiv">
                    <table className="mySkillsTable">
                      <tbody>
                        {executorsList && executorsList.length > 0 ? (
                          executorsList.map((user) => (
                            <SelectedExecutantRow
                              name={user.firstname + " " + user.lastName}
                              onClick={() => removeExecutant(user)}
                            />
                          ))
                        ) : (
                          <FormattedMessage id="task_no-executants" />
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="addNewSkillDiv">
                  <div className="editSkillModalLabel">
                    <FormattedMessage id="task_add-executant" />
                  </div>
                  <div className="editSkillSelectCategoryDiv"></div>

                  <div className="editSkillSuggestedTableDiv">
                    <table className="editSkillModalSuggestedTable">
                      <tbody>
                        <tr>
                          <th colSpan={2}>
                            <FormattedMessage id="task_team-members" />
                          </th>
                        </tr>
                        {projMembers
                          ? projMembers.map((member) => (
                              <TeamExecutantRow
                                name={member.firstname + " " + member.lastName}
                                onClick={() => addTeamMember(member)}
                              />
                            ))
                          : ""}
                      </tbody>
                    </table>
                  </div>
                  <AddExternalExecutantForm
                    onClick={(external) => addExternalExecutor(external)}
                  />
                </div>
                <div>
                  <button
                    className="modalFullCloseButton"
                    onClick={handleShowAlert}
                  >
                    <FormattedMessage id="gen_close" />
                  </button>
                  {/* <input
                  className="modalFullCloseButton"
                  type="button"
                  value="close"
                  onClick={handleShowAlert}
                /> */}
                </div>
              </Modal>
            </div>
            {/* --- ALERT MODAL --- */}
            <div>
              <Modal
                contentClassName="modalBox oneButtonAlertModal"
                className="editSkillModal "
                show={showAlert}
                size="md"
                centered
              >
                <div className="editSkillModalTableTitle">INFO</div>

                <div className="mySkillsDiv">
                  <div className="alertModalMessage">
                    <FormattedMessage id="gen_saved-changes" />
                  </div>
                </div>

                <div>
                  <button
                    className="modalFullCloseButton"
                    onClick={handleCloseAlert}
                  >
                    <FormattedMessage id="gen_close" />
                  </button>
                  {/* <input
                  className="modalFullCloseButton"
                  type="button"
                  value="close"
                  onClick={handleCloseAlert}
                /> */}
                </div>
              </Modal>
            </div>
          </main>
          <Footer />
        </div>
      </IntlProvider>
    </>
  );
}
export default EditTask;
