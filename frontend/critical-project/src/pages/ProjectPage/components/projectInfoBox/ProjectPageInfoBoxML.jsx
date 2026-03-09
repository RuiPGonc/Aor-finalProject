import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../../../../stores/UserStore";

import ProfileImage from "../../../../assets/profileImage.png";
import EmptyMemberIcon from "../../../../assets/emptyIcon.jpg";
import TeamMember from "./TeamMember";
import EmptyTeamMember from "./EmptyTeamMember";
import Modal from "react-bootstrap/Modal";
import { MdOutlineEdit } from "react-icons/md";
import Form from "react-bootstrap/Form";
import { Tooltip } from "@mui/material";
import ManageTeamRowEffectiveMember from "./ManageTeamRowEffectiveMember";
import ManageTeamRowInvitedMember from "./ManageTeamRowInvitedMember";
import ManageTeamRowWannabeMember from "./ManageTeamRowWannabeMember";
import EditProjectModalSearchBar from "./EditProjectModalSearchBar";
import { FaTrophy } from "react-icons/fa";
import {
  getProjectMembers,
  getProjectProposalMembers,
} from "../../actions/actions";
import { editProject } from "../../actions/applyProject";
import { getChatUsers } from "../../../Chatbox/actions/ChatBox_actions";
import { getAllStates } from "../../actions/getAllStates";
import {
  responseInviteMember,
  changeMemberRole,
  removerojectMember,
  cancelInvite,
} from "../../actions/Proposal_Invitation_Members";
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../../../translations/index";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function ProjectPageInfoBoxML(props) {
  const navigate = useNavigate();
  const userId = useStore((state) => state.userId);
  const token = useStore((state) => state.token);
  const profileComplete = useStore((state) => state.profileComplete);
  const locale = useStore((state) => state.language);

  const [show, setShow] = useState(false);
  const [showConfirmationModal, setShowConfirmationModal] = useState(false);
  const [inputs, setInputs] = useState({});
  const [efectiveMemeber, setEfectiveMember] = useState([]);
  const [alteredState, setAlteredState] = useState({});
  const [allStates, setAllStates] = useState([]);
  const [proposalMember, setProposalMember] = useState([]);
  const [reload, setReload] = useState();
  const [allUsers_invite, setAllUsersinvite] = useState([]);
  const [teamMembers, setTeamMembers] = useState([]);
  const [blockBoxes, setBlockBoxes] = useState(true);

  //-----------------------------------------
  function goToContestPage() {
    navigate(`/contest-page/${props.contestWinner.contestId}`, {
      replace: true,
    });
    console.log("Go to contest page!");
  }
  console.log(props.projectState);
  // if(props.projectState==="11"){
  //  document.getElementById('btn_edit_BoxML').style.display="none"
  // }
  console.log(props.members);
  function showIcons(winner) {
    if (winner) {
      return (
        <Tooltip title={`winner - Contest: ${props.contestWinner.title}`}>
          <div onClick={goToContestPage}>
            <FaTrophy />
          </div>
        </Tooltip>
      );
    } else {
      if (
        props.projectState !== "11" &&
        props.projectState !== "7" &&
        props.projectState !== "6"
      ) {
        return (
          <Tooltip id="btn_edit_BoxML" title="edit project info">
            <div>
              <MdOutlineEdit onClick={handleShow} />
            </div>
          </Tooltip>
        );
      }
    }
  }

  useEffect(() => {
    if (props.projectState !== "1") {
      setBlockBoxes(true);
    } else {
      setBlockBoxes(false);
    }
  }, [props.projectState]);

  //-----------------------------------------

  useEffect(() => {
    if (!userId && profileComplete === false) {
      navigate("/", { replace: true });
    }
    console.log(props);

    //estados do projeto
    getAllStates(token, userId, navigate).then((response) => {
      setAllStates(response);

      setTeamMembers(props.members);
    });

    //membros integrantes do projeto
    getProjectMembers(token, userId, props.projectId, navigate).then(
      (response) => {
        setEfectiveMember(response);
        const efectiv_members = response;

        //membros candidatos a integrar o projeto
        getProjectProposalMembers(
          token,
          userId,
          props.projectId,
          navigate
        ).then((response2) => {
          setProposalMember(response2);
          const proposal_Members = response2;

          //obter a lista de users limpa de users propostos e de membros do projeto
          getChatUsers(token, userId, navigate).then((response3) => {
            //  console.log("*todos**")
            //console.log(response)
            const filterEfectiveMembers = response3.filter((user) => {
              return !efectiv_members.some(
                (efectiveUser) => efectiveUser.userId === user.userId
              );
            });
            const filterProposalMembers = filterEfectiveMembers.filter(
              (user) => {
                return !proposal_Members.some(
                  (proposalUser) => proposalUser.userId === user.userId
                );
              }
            );
            setAllUsersinvite(filterProposalMembers);
          });
        });
        // console.log("*membross**")
        // console.log(efectiveMemeber)
        // console.log("*propostos**")
        // console.log(proposalMember)
        // console.log("*restantes**")
        // console.log(filterProposalMembers)
      }
    );

    setReload(false);
  }, [reload]);

  const handleChange = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setInputs((values) => ({ ...values, [name]: value }));
    console.log(name);
    console.log(value);
  };
  const handleShow = () => setShow(true);

  const handleClose = () => {
    console.log("CLOSE MODAL");
    setShow(false);
  };
  const handleShowConfirmationModal = (newState) => {
    setShowConfirmationModal(true);
    setAlteredState(newState);
  };
  const handleCloseConfirmationModal = () => {
    setShowConfirmationModal(false);
    setAlteredState("");
  };

  const changeProjectState = (newState) => {
    console.log("******************************");
    console.log(newState);
    const new_State = { state: newState };
    console.log(new_State);
    editProject(token, userId, props.projectId, new_State, navigate);
    props.reload_father();
    setShowConfirmationModal(false);

    if (newState === "Cancelled") {
      navigate("/home", { replace: true });
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    // const state_=stateOptions(props.projectState)

    const obj_toFetch = {
      projectName: inputs.projectName ? inputs.projectName : props.projectTitle,
      state: props.projectState,
      local: inputs.local ? inputs.local : props.lab,
    };
    console.log(obj_toFetch);

    editProject(token, userId, props.projectId, obj_toFetch, navigate).then(
      (response) => {
        if (typeof response !== "undefined" && response.status === 200) {
          handleClose();
          setReload(true);
          props.reload_father();
          setInputs("");
        }
      }
    );
  };

  function responseProposal(response, userId_member) {
    responseInviteMember(
      token,
      userId,
      props.projectId,
      userId_member,
      response,
      navigate
    ).then((resp) => {
      if (typeof resp !== "undefined" && resp.status === 200) {
        toast.info("Answered.", {
          position: toast.POSITION.TOP_LEFT,
          className: "toast-message",
          hideProgressBar: true,
          autoClose: 3000,
        });
        props.reload_father();
        setReload(true);
      }
    });
  }
  function cancelinvite(userIdRemoved) {
    cancelInvite(token, userId, props.projectId, userIdRemoved, navigate);
    setReload(true);
  }
  function changeRoleMember(userId_member) {
    changeMemberRole(token, userId, props.projectId, userId_member, navigate);
    setReload(true);
  }
  function removeMember(userIdRemoved) {
    removerojectMember(token, userId, props.projectId, userIdRemoved, navigate);
    setReload(true);
    window.location.reload(true);
  }

  function stateDescription(projState) {
    if (projState === "1") {
      return "Planning";
    } else if (projState === "2") {
      return "Ready";
    } else if (projState === "3") {
      return "Proposed for Contest";
    } else if (projState === "4") {
      return "Approved for Contest";
    } else if (projState === "5") {
      return "In Progress";
    } else if (projState === "6") {
      return "Finished";
    } else if (projState === "7") {
      return "Cancelled";
    } else if (projState === "11") {
      return "Refused for Contest";
    }
  }

  function stateOptions(projState) {
    if (projState === "1") {
      return (
        <div className="projectInfoChangeStateOptions">
          <p
            className="projectStateOptions"
            onClick={() => handleShowConfirmationModal(allStates[1])}
          >
            {"to " + allStates[1]}
          </p>
          <p
            className="projectStateOptions"
            onClick={() => handleShowConfirmationModal(allStates[4])}
          >
            {"to " + allStates[4]}
          </p>
        </div>
      );
    } else if (projState === "2" || projState === "3") {
      return (
        <div className="projectInfoChangeStateOptions">
          <p
            className="projectStateOptions"
            onClick={() => handleShowConfirmationModal(allStates[4])}
          >
            {"to " + allStates[4]}
          </p>
        </div>
      );
    } else if (projState === "4") {
      return (
        <div className="projectInfoChangeStateOptions">
          <p
            className="projectStateOptions"
            onClick={() => handleShowConfirmationModal(allStates[2])}
          >
            {"to " + allStates[2]}
          </p>
          <p
            className="projectStateOptions"
            onClick={() => handleShowConfirmationModal(allStates[4])}
          >
            {"to " + allStates[4]}
          </p>
        </div>
      );
    } else if (projState === "5") {
      return (
        <div className="projectInfoChangeStateOptions">
          <p
            className="projectStateOptions"
            onClick={() => handleShowConfirmationModal(allStates[3])}
          >
            {"to " + allStates[3]}
          </p>
          <p
            className="projectStateOptions"
            onClick={() => handleShowConfirmationModal(allStates[4])}
          >
            {"to " + allStates[4]}
          </p>
        </div>
      );
    } else {
      return (
        <div
          className="projectInfoChangeStateOptions"
          style={{ pointerEvents: "none" }}
        >
          <p className="projectStateOptions">no changes available</p>
        </div>
      );
    }
  }

  return (
    <IntlProvider locale={locale} messages={languages[locale]}>
      <ToastContainer />
      <div>
        <div className="projectPageProjectInfoBoxML">
          <table className="projectInfoBoxTitleTableML">
            <tbody>
              <tr>
                <td className="projectInfoBoxTitleTableTitleCellML">
                  <h1 className="projectInfoBoxTitleML">
                    {props.projectTitle}
                  </h1>
                </td>
                <td className="projectInfoBoxTitleTableIconCellML">
                  {showIcons(props.winner)}
                </td>
              </tr>
            </tbody>
          </table>
          <h4 className="projectInfoBoxLab">{props.lab}</h4>
          <table className="projectInfoStateTable">
            <tbody>
              <tr>
                <td className="projectInfoInputStateCell">
                  <input
                    className="projectInfoInputState"
                    value={stateDescription(props.projectState)}
                    disabled
                  />
                </td>
                <td>
                  <div
                    id="projectInfoChangeStateDiv"
                    className="projectInfoChangeStateDiv"
                  >
                    <input
                      className="projectInfoChangeState"
                      value="change"
                      disabled
                    />
                    {stateOptions(props.projectState)}
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
          <div className="newProjectMembersContainer">
            <table className="newProjectMembersTable">
              <tbody>
                <tr>
                  <td className="newProjectMembersTableLabelCell">
                    <FormattedMessage id="gen_team" />
                  </td>
                </tr>
                <tr>
                  <td className="newProjectMembersTableTeamCell">
                    {teamMembers.map((user) => (
                      <TeamMember
                        photo={user.photoUrl}
                        firstName={user.firstname}
                        lastName={user.lastName}
                        role={user.manager ? "Manager" : "Member"}
                        user_id={user.userId}
                      />
                    ))}
                    {Array.from({ length: props.emptyMembers }).map(() => (
                      <EmptyTeamMember photo={EmptyMemberIcon} />
                    ))}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        {/* --- MODAL --- */}
        <div>
          <Modal
            contentClassName="modalBox"
            className="editProfileModal"
            show={show}
            size="xl"
            centered
            // onHide={handleClose}
          >
            <form onSubmit={handleSubmit}>
              <table className="editProfileModalTable">
                <tbody>
                  <tr>
                    <td className="editProfileModalTableLeftColumn editProfileModalTableTitleCell">
                      <FormattedMessage id="project_edit-info-title" />
                    </td>
                    <td></td>
                    <td className="editProfileModalTableRightColumn"></td>
                  </tr>
                  <tr className="editProfileModalTableEmptyRow">
                    <td colSpan={3}></td>
                  </tr>
                  <tr>
                    <td>
                      <div id="edit_projName">
                        <input
                          className="editProfileModalTableHalfSizedInput"
                          type="text"
                          placeholder="Project title *"
                          name="projectName"
                          onChange={handleChange}
                          defaultValue={props.projectTitle}
                          disabled={blockBoxes}
                          required
                        />
                      </div>
                    </td>
                    <td></td>
                    <td>
                      {" "}
                      <div>
                        <Form.Select
                          id="edit_lab"
                          className="editProfileModalTableSelectWorkplace"
                          name="local"
                          onChange={handleChange}
                          required
                          disabled={blockBoxes}
                          value={inputs.local ? inputs.local : props.lab}
                        >
                          <option>
                            <FormattedMessage id="create_project-lab-lcase" />
                          </option>
                          <option value="Lisboa">Lisboa</option>
                          <option value="Coimbra">Coimbra</option>
                          <option value="Porto">Porto</option>
                          <option value="Tomar">Tomar</option>
                          <option value="Viseu">Viseu</option>
                          <option value="Vila Real">Vila Real</option>
                        </Form.Select>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td colSpan={3}>
                      <div className="editProjectModalTeamContainer">
                        <div className="editTeamModalLabel">
                          <FormattedMessage id="gen_team" />
                        </div>
                        <div className="editProjectModalTeamDiv">
                          {efectiveMemeber
                            ? efectiveMemeber.map((member) => (
                                <ManageTeamRowEffectiveMember
                                  firstName={member.firstname}
                                  photo={member.photoUrl}
                                  lastName={member.lastName}
                                  role={member.manager ? "Manager" : "Member"}
                                  userId={member.userId}
                                  changeRoleMember={() =>
                                    changeRoleMember(member.userId)
                                  }
                                  removeMember={() =>
                                    removeMember(member.userId)
                                  }
                                />
                              ))
                            : ""}

                          {proposalMember
                            ? proposalMember.map((member) => {
                                if (member.invite) {
                                  return (
                                    <ManageTeamRowInvitedMember
                                      firstName={member.firstname}
                                      photo={member.photoUrl}
                                      lastName={member.lastName}
                                      userId={member.userId}
                                      onClick={() =>
                                        cancelinvite(member.userId)
                                      }
                                    />
                                  );
                                }
                                return null;
                              })
                            : null}

                          {proposalMember
                            ? proposalMember.map((member) => {
                                if (member.propose) {
                                  return (
                                    <ManageTeamRowWannabeMember
                                      firstName={member.firstname}
                                      photo={member.photoUrl}
                                      lastName={member.lastName}
                                      userId={member.userId}
                                      onClick={(response) =>
                                        responseProposal(
                                          response,
                                          member.userId
                                        )
                                      }
                                    />
                                  );
                                }
                                return null;
                              })
                            : null}
                        </div>
                      </div>
                    </td>
                  </tr>
                  <EditProjectModalSearchBar
                    members={allUsers_invite}
                    projectId={props.projectId}
                    reload_father={() => setReload(true)}
                    closeModal={() => setShow(false)}
                  />
                  <tr>
                    <td>
                      <button
                        className="editProfileModalTableCancelButton"
                        onClick={handleClose}
                      >
                        {" "}
                        <FormattedMessage id="gen_close" />
                      </button>
                    </td>
                    <td></td>
                    <td>
                      <button
                        type="submit"
                        className="editProfileModalTableSaveButton"
                      >
                        <FormattedMessage id="gen_save" />
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </form>
          </Modal>
        </div>
        {/* --- CONFIRMATION MODAL --- */}
        <div>
          <Modal
            contentClassName="modalBox"
            className="changeStateConfirmationModal"
            show={showConfirmationModal}
            size="lg"
            centered
            // onHide={handleClose}
          >
            <table className="changeStateConfirmationModalTable">
              <tbody>
                <tr>
                  <td
                    colSpan={3}
                    className="changeStateConfirmationModalTitleCell"
                  >
                    <FormattedMessage id="gen_confirmation" />
                  </td>
                </tr>
                <tr className="changeStateConfirmationModalTextCell">
                  <td
                    colSpan={3}
                    className="changeStateConfirmationModalTextCell"
                  >
                    <p>
                      <FormattedMessage id="question_change-project-state" />{" "}
                      <b>{alteredState}</b>?
                    </p>
                  </td>
                </tr>
                <tr>
                  <td className="changeStateConfirmationModalButtonCell">
                    <button
                      className="changeStateConfirmationModalCancelButton"
                      onClick={handleCloseConfirmationModal}
                    >
                      <FormattedMessage id="gen_cancel" />
                    </button>
                  </td>
                  <td className="changeStateConfirmationModalSpaceCell"></td>
                  <td>
                    <button
                      className="changeStateConfirmationModalYesButton"
                      onClick={() => changeProjectState(alteredState)}
                    >
                      <FormattedMessage id="gen_continue" />
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </Modal>
        </div>
      </div>
    </IntlProvider>
  );
}

export default ProjectPageInfoBoxML;
