import React, { useEffect, useState, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useStore } from "../../stores/UserStore";
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../translations/index";

import Modal from "react-bootstrap/Modal";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { BsCaretDownFill, BsEyeFill } from "react-icons/bs";
import { MdOutlineEdit, MdClose } from "react-icons/md";
import Prerequisite from "../ShowTask/components/Prerequisite";
import EmptyPrerequisite from "../ShowTask/components/EmptyPrerequisite";
import OtherExecutants from "../ShowTask/components/OtherExecutants";
import Form from "react-bootstrap/Form";
import { Tooltip } from "@mui/material";
import PreRequisiteTaskRow from "../EditTask/components/PreRequisiteTaskRow";
import ChosenPrerequisiteTaskRow from "../EditTask/components/ChosenPrerequisiteTaskRow";
import TeamExecutantRow from "../EditTask/components/TeamExecutantRow";
import AddExternalExecutantForm from "../EditTask/components/AddExternalExecutantForm";
import SelectedExecutantRow from "../EditTask/components/SelectedExecutantRow";
import EmptyExecutants from "../ShowTask/components/EmptyExecutants";
import { performCreateTask } from "./actions/performCreateTask";
import {
  getProjectTasks,
  getProjectMembers,
} from "../ProjectPage/actions/actions";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function CreateTask(props) {
  const [showA, setShowA] = useState(false);
  const [showB, setShowB] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const { projectId } = useParams();
  const userId = useStore((state) => state.userId);
  const token = useStore((state) => state.token);
  const profileComplete = useStore((state) => state.profileComplete);
  const [projMembers, setProjMembers] = useState([]);
  const [reload, setReload] = useState();
  const [projectTasks, setProjectTasks] = useState([]);
  const [preceedList, setPreceedLsit] = useState([]);
  const [executantList, setExecutantList] = useState([]);
  const [responsab, setResp] = useState();
  const [respList, setRespList] = useState([]);
  const navigate = useNavigate();
  const locale = useStore((state) => state.language);

  //--------------------------------------------
  function handleShowA(e) {
    e.stopPropagation();
    setShowA(true);
  }
  const handleShowAlert = () => setShowAlert(true);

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
  //--------------------------------------------
  useEffect(() => {
    if (!userId && profileComplete === false) {
      navigate("/", { replace: true });
    }

    getProjectMembers(token, userId, projectId, navigate).then((response) => {
      setProjMembers(response);
      console.log(response);
      setRespList(response);
    });

    getProjectTasks(token, userId, projectId, 0, navigate).then((response) => {
      setProjectTasks(response);
    });

    setReload(false);
  }, [reload]);

  const [inputs, setInputs] = useState({});

  const handleChange = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setInputs((values) => ({ ...values, [name]: value }));

    //se mudar o responsável pela task
    if (name === "responsible") {
      if (typeof inputs.responsible !== "undefined") {
        const newLst = [...projMembers, responsab];

        const user_id = Number(value);
        const newResp = newLst.find((item) => {
          return item.userId === user_id;
        });
        setResp(newResp);

        const newList_Team = newLst.filter((item) => {
          return item.userId !== user_id;
        });
        setProjMembers(newList_Team);
        console.log(newList_Team);
      } else {
        const user_id = Number(value);
        const newResp = projMembers.find((item) => {
          return item.userId === user_id;
        });
        setResp(newResp);

        const newList_Team = projMembers.filter((item) => {
          return item.userId !== user_id;
        });
        setProjMembers(newList_Team);
        console.log(newList_Team);
      }
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    //montar o objeto para o fetch. juntar a preceedList

    //preparar a lsita de executantes
    let executList = [];
    if (executantList.length > 0) {
      executList = executantList.map((entity) => {
        if (entity.lastName === "- External Entity") {
          return entity.firstname;
        } else {
          return "userId#" + entity.userId;
        }
      });
    }

    if (typeof inputs.responsible === "undefined") {
      toast.warning("To create the task you must select one responsible", {
        position: toast.POSITION.TOP_LEFT,
        className: "toast-message",
        hideProgressBar: true,
        autoClose: 3000,
      });
    } else {
      let preceedList_toObject = [];
      if (preceedList.length > 0) {
        preceedList_toObject = preceedList.map((task) => {
          return task.taskId;
        });
      }
      console.log(preceedList_toObject);
      const obj_toFetch = {
        title: inputs.title,
        startTime: inputs.startTime,
        details: inputs.description,
        duration: inputs.duration,
        userId_responsible: inputs.responsible,
        state: "Planned",
        projectId: projectId,
        preceedTaskList_id: preceedList_toObject,
        executorList: executList,
      };
      console.log(obj_toFetch);
      performCreateTask(token, userId, obj_toFetch, navigate).then(
        (response) => {
          console.log(response);
          if (response == "200") {
            setInputs("");
            setExecutantList("");
            setPreceedLsit("");

            goBack();
          }
        }
      );
    }
  };

  function goBack() {
    navigate(`/project-planification/${projectId}`, {
      replace: true,
    });
  }
  function removePreceedList(Task) {
    const novaLista = preceedList.filter((item) => item !== Task);
    setPreceedLsit(novaLista);

    const newList = [...projectTasks, Task];
    setProjectTasks(newList);
    // setReload(true)
  }

  function addPreRequisiteTask(Task) {
    const newList = [...preceedList, Task];
    setPreceedLsit(newList);

    const newList_TaskList = projectTasks.filter((item) => item !== Task);
    setProjectTasks(newList_TaskList);
    // setReload(true)
  }
  function addTeamMember(user) {
    const newExect = [...executantList, user];
    setExecutantList(newExect);

    const newList_Team = projMembers.filter((item) => item !== user);
    setProjMembers(newList_Team);
    const newResp_List = respList.filter((item) => item !== user);
    setRespList(newResp_List);
    //setReload(true)
  }

  function removeExecutant(user) {
    const novaLista = executantList.filter((item) => item !== user);
    setExecutantList(novaLista);

    if (user.lastName !== "- External Entity") {
      const newList = [...projMembers, user];
      setProjMembers(newList);

      const newResList = [...respList, user];
      setRespList(newResList);
      console.log(newResList);
    }

    //setReload(true)
  }
  function addExternalExecutor(entity) {
    const newEx = [...executantList, entity];
    setExecutantList(newEx);

    console.log(executantList);
    console.log(entity);
    console.log(newEx);
    //setReload(true)
  }
  return (
    <>
      <ToastContainer />
      <IntlProvider locale={locale} messages={languages[locale]}>
        <div id="showTaskGeneralContainer">
          <Header pageName={<FormattedMessage id="page_name-create-task" />} />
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
                          <td className="showTaskLabelCell"></td>
                        </tr>
                        <tr>
                          <td className="showTaskNameCell" colSpan={3}>
                            <input
                              onChange={handleChange}
                              name="title"
                              className="showTaskNameEnabledInput"
                              type="text"
                              required
                              value={inputs.title ? inputs.title : ""}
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
                              onChange={handleChange}
                              name="description"
                              className="showTaskDescriptionEnabledInput"
                              value={
                                inputs.description ? inputs.description : ""
                              }
                              required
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
                                <MdOutlineEdit onClick={handleShowA} />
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
                              value={inputs.startTime ? inputs.startTime : ""}
                              required
                            />
                          </td>
                          <td></td>
                          <td className="showTaskDurationCell">
                            <input
                              onChange={handleChange}
                              name="duration"
                              className="showTaskDurationEnabledInput"
                              type="number"
                              min={"1"}
                              value={inputs.duration ? inputs.duration : ""}
                              required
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
                                <MdOutlineEdit onClick={handleShowB} />
                              </div>
                            </Tooltip>
                          </td>
                        </tr>
                        <tr>
                          <td className="showTaskResponsibleCell">
                            <Form.Select
                              className="showTaskResponsibleEnabledSelect"
                              onChange={handleChange}
                              required
                              name="responsible"
                              value={
                                inputs.responsible
                                  ? inputs.responsible
                                  : "Select one member"
                              }
                            >
                              <option disabled>Select one member</option>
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
                              {executantList && executantList.length > 0 ? (
                                executantList.map((member) => (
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

                                  //   <option value={member.userId}>
                                  //   {member.firstname + " " + member.lastName}
                                  // </option>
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
                              onClick={goBack}
                            >
                              <FormattedMessage id="gen_cancel" />
                            </button>

                            {/* <input
                            className="showTaskBackButton"
                            type="button"
                            value="cancel"
                            onClick={goBack}
                          /> */}
                          </td>
                          <td></td>
                          <td className="showTaskButtonCell"></td>
                          <td></td>
                          <td className="editTaskSaveButtonCell">
                            <input
                              className="editTaskSaveButton"
                              type="submit"
                              value="create task"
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
                        {executantList && executantList.length > 0 ? (
                          executantList.map((user) => (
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
                  <div>
                    <AddExternalExecutantForm
                      onClick={(external) => addExternalExecutor(external)}
                    />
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
export default CreateTask;
