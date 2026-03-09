import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useStore } from "../../../stores/UserStore";

import Modal from "react-bootstrap/Modal";
import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import ProjectDescriptionAccordion from "../components/accordions/ProjectDescriptionAccordion";
import ProjectKeywordsAccordion from "../components/accordions/ProjectKeywordsAccordion";
import ProjectSkillsAccordion from "../components/accordions/ProjectSkillsAccordion";
import ProjectResourcesAccordion from "../components/accordions/ProjectResourcesAccordion";
import ProjectPlanAccordion from "../components/accordions/ProjectPlanAccordion";
import ProjectPageInfoBoxMemberLayout from "../components/projectInfoBox/ProjectPageInfoBoxMemberLayout";
import ProjectPageInfoBoxMemberLayoutTall from "../components/projectInfoBox/ProjectPageInfoBoxMemberLayoutTall";
import DeclineButtonMedium from "../components/mainButtons/DeclineButtonMedium";
import AcceptButtonMedium from "../components/mainButtons/AcceptButtonMedium";
import WinnerButton from "../components/mainButtons/WinnerButton";
import RefusedLabel from "../components/mainButtons/refusedLabel";
import WinnerBottomMark from "../components/mainButtons/WinnerBottomMark";
import { getProjectInfo, getProjectTasks } from "../actions/actions";
import {
  getContests,
  declareWinner,
} from "../../ProjectPage/actions/contest_actions";
import { applicationResponse } from "../actions/contest_actions";
import { responseInviteMember } from "../actions/Proposal_Invitation_Members";
import ProjectPlanAccordionGantt_ from "../components/accordions/ProjectPlanAccordionGantt_";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function ProjectPageAcceptanceLayout({ projectId, contestId }) {
  const navigate = useNavigate();
  const userId = useStore((state) => state.userId);
  const token = useStore((state) => state.token);
  const profileComplete = useStore((state) => state.profileComplete);

  const [reload, setReload] = useState();
  const [projInfo, setProjInfo] = useState([]);
  const [contestInfo, setContestInfo] = useState([]);
  const [description, setDescription] = useState();
  const [keywords, setKeyWords] = useState([]);
  const [skills, setSkills] = useState([]);
  const [resources, setResources] = useState([]);
  const [planification, setPlanification] = useState([]);
  const [state, setState] = useState();
  const [lab, setLab] = useState();
  const [name, setname] = useState();
  const [members, setMembers] = useState([]);
  const [maxMembers, setmaxMembers] = useState();
  const [emptyMembers, setEmptyMembers] = useState();
  const [duration, setDuration] = useState();
  const [control, setControl] = useState();
  const [contestWinner, setContestWinner] = useState(false);
  const [contestState, setcontestState] = useState();

  const [showConfirmRefusalModal, setShowConfirmRefusalModal] = useState(false);
  const [showConfirmAcceptanceModal, setShowConfirmAcceptanceModal] =
    useState(false);

  useEffect(() => {
    if (!userId && profileComplete === false) {
      navigate("/", { replace: true });
    }

    getProjectInfo(token, userId, projectId, navigate).then((response) => {
      setProjInfo(response);
      setDescription(response.description);
      setKeyWords(response.keyWords);
      setResources(response.resources);
      setSkills(response.skillsList);
      setState(response.state);
      let state_proj = response.state;

      setLab(response.workPlace);
      setname(response.name);
      setMembers(response.memberInfo);
      setmaxMembers(response.numMembers);
      setDuration(response.duration);

      console.log(response);

      const maxMembers = response.numMembers;
      const actualMembers = response.memberInfo.length;
      const empty = maxMembers - actualMembers;
      setEmptyMembers(empty);

      getContests(token, userId, contestId, navigate).then((response) => {
        // console.log(response)
        console.log(response[0]);
        setcontestState(response[0].state);
        setContestInfo(response[0]);
        if (response[0].projectWinner_id !== 0) {
          setContestWinner(true);
        }

        if (response[0].projectWinner_id === projectId) {
          setControl("winner");
        } else if (state_proj === "6" && response[0].state === "Concluded") {
          setControl("Accepted");
        } else if (state_proj === "3") {
          setControl("Proposed for Contest");
        } else if (state_proj === "11") {
          setControl("refused");
        }
      });
    });

    getProjectTasks(token, userId, projectId, 0, navigate).then((response) => {
      setPlanification(response);
      console.log(response);
      //getProjectDuration(response)
      //get_ProjectDuration(response)
    });
    setReload(false);
  }, [state, contestId, projectId, reload]);

  function declineApplication() {
    applicationResponse(
      token,
      userId,
      contestId,
      projectId,
      false,
      navigate
    ).then((response) => {
      if (typeof response !== "undefined" && response.status === 200) {
        toast.info("Project Refused" , {
          position: toast.POSITION.TOP_LEFT,
          className: "toast-message",
          hideProgressBar: true,
          autoClose: 3000,
        });
        setShowConfirmRefusalModal(false);
        setReload(true);
        navigate(`/contest-page/${contestId}/false`, { replace: true });
      }
    });
  }

  function acceptApplication() {
    applicationResponse(
      token,
      userId,
      contestId,
      projectId,
      true,
      navigate
    ).then((response) => {
      if (typeof response !== "undefined" && response.status === 200) {
        toast.info("Project Accepted" , {
          position: toast.POSITION.TOP_LEFT,
          className: "toast-message",
          hideProgressBar: true,
          autoClose: 3000,
        });
        setShowConfirmAcceptanceModal(false);
        setReload(true);
        navigate(`/contest-page/${contestId}/false`, { replace: true });
      }
    });
  }
  function declare_Winner() {
    declareWinner(token, userId, contestId, projectId, navigate).then(
      (response) => {
        if (typeof response !== "undefined" && response.status === 200) {
          toast.info("We have a winner!" , {
            position: toast.POSITION.TOP_LEFT,
            className: "toast-message",
            hideProgressBar: true,
            autoClose: 3000,
          });
          setContestWinner(true);
          setState("");
        }
        setReload(true);
      }
    );
  }

  function showInfoBox(control) {
    if (
      (control === "Proposed for Contest" && contestState !== "Open") ||
      (control === "Accepted" && !contestWinner) ||
      control === "winner" ||
      control === "refused"
    ) {
      return (
        <ProjectPageInfoBoxMemberLayout
          projectTitle={name}
          projectState={state}
          lab={lab}
          members={members ? members : []}
          emptyMembers={emptyMembers}
          maxMembers={maxMembers}
          projectId={projectId}
          winner={contestWinner}
        />
      );
    } else {
      return (
        <ProjectPageInfoBoxMemberLayoutTall
          projectTitle={name}
          projectState={state}
          lab={lab}
          members={members ? members : []}
          emptyMembers={emptyMembers}
          maxMembers={maxMembers}
          projectId={projectId}
          winner={contestWinner}
        />
      );
    }
  }

  function showMainButtons(control) {
    console.log(contestState);
    if (control === "Proposed for Contest" && contestState !== "Open") {
      return (
        <div className="acceptanceButtonsBundle">
          {/* <DeclineButtonMedium onClick={declineApplication} />{" "} */}
          <DeclineButtonMedium onClick={handleRefusalModal} />{" "}
          {/* <AcceptButtonMedium onClick={acceptApplication} /> */}
          <AcceptButtonMedium onClick={handleAcceptanceModal} />
        </div>
      );
    } else if (control === "Accepted" && !contestWinner) {
      return <WinnerButton onClick={declare_Winner} />;
    } else if (control === "winner") {
      return <WinnerBottomMark />;
    } else if (control === "refused") {
      return <RefusedLabel />;
    }
  }

  function handleRefusalModal() {
    if (!showConfirmRefusalModal) {
      setShowConfirmRefusalModal(true);
    } else {
      setShowConfirmRefusalModal(false);
    }
  }

  function handleAcceptanceModal() {
    if (!showConfirmAcceptanceModal) {
      setShowConfirmAcceptanceModal(true);
    } else {
      setShowConfirmAcceptanceModal(false);
    }
  }

  return (
    <>
    <ToastContainer />
      <div id="projectPageGeneralContainer">
        <Header pageName="PROJECT PAGE" />
        <main id="projectPageMain">
          <section className="projectPageLeftContainer">
            <div className="projectPageLeftElementsBox">
              {state && showInfoBox(control)}

              <div className="projectPageButtonsContainer">
                {showMainButtons(control)}
              </div>
            </div>
          </section>
          <section className="projectPageRightContainer">
            <div className="projectPageRightContentBox">
              <ProjectDescriptionAccordion
                description={description}
                projectId={projectId}
              />
              <ProjectKeywordsAccordion
                keywords={keywords}
                projectId={projectId}
              />
              <ProjectSkillsAccordion
                skills={skills ? skills : []}
                projectId={projectId}
              />
              <ProjectResourcesAccordion
                resources={resources ? resources : []}
                projectId={projectId}
              />
              {/* <ProjectPlanAccordion
              projectId={projectId}
              reload_father={() => setReload(true)}
              duration={duration}
              title={name}
              planification={planification}
            /> */}
              <ProjectPlanAccordionGantt_
                projectId={projectId}
                reload_father={() => setReload(true)}
                duration={duration}
                title={name}
                memberType={"member"}
                state={state}
              />
            </div>
          </section>
        </main>
        <Footer />
      </div>
      {/* --- CONFIRM REFUSAL MODAL --- */}
      <div>
        <Modal
          contentClassName="modalBox"
          className="changeStateConfirmationModal"
          show={showConfirmRefusalModal}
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
                  CONFIRMATION
                </td>
              </tr>
              <tr className="changeStateConfirmationModalTextCell">
                <td
                  colSpan={3}
                  className="changeStateConfirmationModalTextCell"
                >
                  <p>
                    Do you want to <b>DECLINE</b> this project's application?
                  </p>
                </td>
              </tr>
              <tr>
                <td className="changeStateConfirmationModalButtonCell">
                  <input
                    type="button"
                    className="changeStateConfirmationModalCancelButton"
                    onClick={handleRefusalModal}
                    value="No"
                  />
                </td>
                <td className="changeStateConfirmationModalSpaceCell"></td>
                <td>
                  <input
                    type="button"
                    className="changeStateConfirmationModalYesButton"
                    onClick={declineApplication}
                    value="Yes"
                  />
                </td>
              </tr>
            </tbody>
          </table>
        </Modal>
      </div>
      {/* --- CONFIRM ACCEPTANCE MODAL --- */}
      <div>
        <Modal
          contentClassName="modalBox"
          className="changeStateConfirmationModal"
          show={showConfirmAcceptanceModal}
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
                  CONFIRMATION
                </td>
              </tr>
              <tr className="changeStateConfirmationModalTextCell">
                <td
                  colSpan={3}
                  className="changeStateConfirmationModalTextCell"
                >
                  <p>
                    Do you want to <b>ACCEPT</b> this project's application?
                  </p>
                </td>
              </tr>
              <tr>
                <td className="changeStateConfirmationModalButtonCell">
                  <input
                    type="button"
                    className="changeStateConfirmationModalCancelButton"
                    onClick={handleAcceptanceModal}
                    value="No"
                  />
                </td>
                <td className="changeStateConfirmationModalSpaceCell"></td>
                <td>
                  <input
                    type="button"
                    className="changeStateConfirmationModalYesButton"
                    onClick={acceptApplication}
                    value="Yes"
                  />
                </td>
              </tr>
            </tbody>
          </table>
        </Modal>
      </div>
    </>
  );
}

export default ProjectPageAcceptanceLayout;
