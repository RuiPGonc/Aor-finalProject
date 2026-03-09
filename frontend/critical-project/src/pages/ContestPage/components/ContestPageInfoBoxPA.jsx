import React, { useState, useEffect } from "react";
import Tooltip from "@mui/material/Tooltip";
import { MdOutlineEdit } from "react-icons/md";
import Form from "react-bootstrap/Form";
import Modal from "react-bootstrap/Modal";
import { getContestStates } from "../actions/getContestStates";
import { useStore } from "../../../stores/UserStore";
import { useNavigate } from "react-router-dom";
import { BsFilePdf } from "react-icons/bs";
import { IoStatsChart } from "react-icons/io5";
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../../translations/index";

import ManageTeamRowEffectiveMember from "../../ProjectPage/components/projectInfoBox/ManageTeamRowEffectiveMember";
import EditProjectModalSearchBar from "../../ProjectPage/components/projectInfoBox/EditProjectModalSearchBar";
import {
  changeContestStatus,
  editContest,
  getContestStatistic,
} from "../actions/actions";
import StatisticsFile from "./StatisticsFile";
import { PDFDownloadLink } from "@react-pdf/renderer";
import { Button } from "@mui/material";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


function ContestPageInfoBoxPA(props) {
  const userId = useStore((state) => state.userId);
  const token = useStore((state) => state.token);
  const navigate = useNavigate();
  const [show, setShow] = useState(false);
  const [showConfirmationModal, setShowConfirmationModal] = useState(false);
  const [statisticModal, setstatisticModal] = useState(false);

  const [inputs, setInputs] = useState({});
  const [contestStates, setContestStates] = useState([]);
  const [alteredState, setAlteredState] = useState({});
  const [reload, setReload] = useState();
  const [contestStatistic, setContestStatistic] = useState();

  const [startDate, setStartDate] = useState();
  const [finishTimeApply, setFinishTimeAplly] = useState();
  const [finishTimeCOntest, setFinishTimeContest] = useState();
  const locale = useStore((state) => state.language);

  const handleChange = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setInputs((values) => ({ ...values, [name]: value }));
  };
  const [stateValue, setStateValue] = useState();

  //---------------------

  useEffect(() => {
    console.log(props.contestTitle);
    //estados do concurso
    getContestStates(token, userId, navigate).then((response) => {
      setContestStates(response);
      console.log(response);
    });
    switch (props.state) {
      case "Planning":
        setStateValue("1");
        break;
      case "OnGoing":
        setStateValue("9");
        break;
      case "Open":
        setStateValue("8");
        break;
      case "Concluded":
        setStateValue("10");
        break;
    }
    setStartDate(props.startingDate);
    setFinishTimeAplly(props.applicationsDeadline);
    setFinishTimeContest(props.endingDate);

    contest_Statistics();
  }, [reload, props.state, props]);

  //---------------------
  const handleShow = () => setShow(true);

  const handleShowConfirmationModal = (newState) => {
    setShowConfirmationModal(true);
    setAlteredState(newState);
  };
  const handleCloseConfirmationModal = () => {
    setShowConfirmationModal(false);
    setAlteredState("");
  };
  const handleClose = () => {
    console.log("CLOSE MODAL");
    setShow(false);
  };

  const handleShowStatisticModal = () => {
    contest_Statistics();
    setstatisticModal(true);
  };

  const handleCloseStatisticModal = () => {
    console.log("CLOSE Statistic MODAL");
    setstatisticModal(false);
  };
  const handleSubmit = async (event) => {
    event.preventDefault();

    let title_obj = inputs.title;
    let startDate_obj = inputs.startingDate;
    let applDeadeline_obj = inputs.applicationsDeadline;
    let endDate_obj = inputs.endingDate;
    let numMax_obj = inputs.maxAdmission;

    if (typeof title_obj == "undefined" || title_obj == "") {
      title_obj = props.contestTitle;
    }
    if (typeof startDate_obj == "undefined" || startDate_obj == "") {
      startDate_obj = props.startingDate;
    }
    if (typeof applDeadeline_obj == "undefined" || applDeadeline_obj == "") {
      applDeadeline_obj = props.applicationsDeadline;
    }
    if (typeof endDate_obj == "undefined" || endDate_obj == "") {
      endDate_obj = props.endingDate;
    }
    if (typeof numMax_obj == "undefined" || numMax_obj == 0) {
      numMax_obj = props.admissions;
    }
    let dates = checkDates(startDate_obj, applDeadeline_obj, endDate_obj);
    if (dates) {
      const objToFectch = {
        closeTimeApply: applDeadeline_obj,
        openTimeContest: startDate_obj,
        closeTimeContest: endDate_obj,
        num_of_projects: Number(numMax_obj),
        title: title_obj,
      };
      console.log(objToFectch);
      console.log(props.contestId);
      editContest(token, userId, props.contestId, objToFectch, navigate);
      setInputs("");
      setShow(false);
      props.reload_father();
      window.location.reload(true);
    }
  };

  function checkDates(startDate_obj, applDeadeline_obj, endDate_obj) {
    const openDate = new Date(startDate_obj);
    const closeApply = new Date(applDeadeline_obj);
    const closeContest = new Date(endDate_obj);
    const currentDate = new Date();

    if (
      openDate < currentDate ||
      closeApply < currentDate ||
      closeContest < currentDate
    ) {
      toast.error(
        "There are problems with the selected dates. \n They cant't be set to a date before today."
        , {
          position: toast.POSITION.TOP_LEFT,
          className: "toast-message",
          hideProgressBar: true,
          autoClose: 3000,
        });
      return false;
    }
    if (closeApply < openDate || closeContest < openDate) {
      toast.error(
        "There are problems with the dates. Please check the cronology of the selected dates.\n The Ending Date or Applications Deadline can't be set to before the Starting Date."
        , {
          position: toast.POSITION.TOP_LEFT,
          className: "toast-message",
          hideProgressBar: true,
          autoClose: 3000,
        });
      return false;
    }
    if (closeContest < closeApply) {
      toast.error(
        "There are problems with the dates. Please check the cronology of the selected dates selected.\n The Ending Date can't be set to before the Applications Deadline."
        , {
          position: toast.POSITION.TOP_LEFT,
          className: "toast-message",
          hideProgressBar: true,
          autoClose: 3000,
        });
      return false;
    }
    return true;
  }

  const changeContestState = (newState) => {
    changeContestStatus(token, userId, props.contestId, newState, navigate);
    setShowConfirmationModal(false);
    props.reload_father();
  };

  function stateDescription(contestState) {
    if (contestState === "1") {
      return "Planning";
    } else if (contestState === "8") {
      return "Open";
    } else if (contestState === "9") {
      return "Ongoing";
    } else if (contestState === "10") {
      return "Concluded";
    }
  }

  function stateOptions(projState) {
    if (projState === "1") {
      return (
        <div className="projectInfoChangeStateOptions">
          <p
            className="projectStateOptions"
            onClick={() => handleShowConfirmationModal(contestStates[1])}
          >
            {"to " + contestStates[1]}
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
  function contest_Statistics() {
    getContestStatistic(token, userId, props.contestId, navigate).then(
      (response) => {
        console.log(response);
        //  console.log(response.num_proj_accepted_byLocal__percent[0].number)
        setContestStatistic(response);
      }
    );
  }
  function showTopRightIcon(state) {
    if (state === "1") {
      return (
        <Tooltip title="edit contest info">
          <div>
            <MdOutlineEdit onClick={handleShow} />
          </div>
        </Tooltip>
      );
    } else if (state === "10") {
      return (
        <PDFDownloadLink
          document={
            contestStatistic && <StatisticsFile statistic={contestStatistic} />
          }
          fileName="Contest Statistics"
        >
          <Tooltip title="download contest statistics">
            <div style={{ color: "#a6a6a6" }}>
              <IoStatsChart />
            </div>
          </Tooltip>
        </PDFDownloadLink>
      );
    }
  }

  return (
    <><ToastContainer />
    <IntlProvider locale={locale} messages={languages[locale]}>
      <>
        <div className="contestPageInfoBoxPA">
          <table className="projectInfoBoxTitleTableML">
            <tbody>
              <tr>
                <td className="projectInfoBoxTitleTableTitleCellML">
                  <h1 className="contestPageInfoBoxTitle">
                    {props.contestTitle}
                  </h1>
                </td>
                <td className="projectInfoBoxTitleTableIconCellML">
                  {showTopRightIcon(stateValue)}
                </td>
              </tr>
            </tbody>
          </table>
          <table className="projectInfoStateTable">
            <tbody>
              <tr>
                <td className="projectInfoInputStateCell">
                  <input
                    className="projectInfoInputState"
                    value={stateDescription(stateValue)}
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
                    {stateOptions(stateValue)}
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
          {/* <h4 className="projectInfoBoxLab">{props.lab}</h4> */}
          <div className="contestDatesContainer">
            <table className="contestDatesContainerTable">
              <tbody>
                <tr>
                  <td className="contestDatesContainerTitleCell">
                    <FormattedMessage id="contest_create-max-admissions" />
                  </td>
                  <td className="contestDatesContainerContentCell">
                    {props.admissions}
                  </td>
                </tr>
                <tr>
                  <td className="contestDatesContainerTitleCell">
                    <FormattedMessage id="gen_starting-date-caps" />:{" "}
                  </td>
                  <td className="contestDatesContainerContentCell">
                    <input type="date" defaultValue={startDate} disabled />
                  </td>
                </tr>
                <tr>
                  <td className="contestDatesContainerTitleCell">
                    <FormattedMessage id="contest_create-deadline" />:
                  </td>
                  <td className="contestDatesContainerContentCell">
                    <input
                      type="date"
                      defaultValue={finishTimeApply}
                      disabled
                    />
                  </td>
                </tr>
                <tr>
                  <td className="contestDatesContainerTitleCell">
                    <FormattedMessage id="gen_ending-date-caps" />:
                  </td>
                  <td className="contestDatesContainerContentCell">
                    <input
                      type="date"
                      defaultValue={finishTimeCOntest}
                      disabled
                    />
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
            className="editContestModal"
            show={show}
            size="xl"
            centered
            // onHide={handleClose}
          >
            <form onSubmit={handleSubmit}>
              <table className="createContestModalTable">
                <tbody>
                  <tr>
                    <td
                      colSpan={5}
                      className="createContestModalTableTitleCell"
                    >
                      <FormattedMessage id="contest_edit-title" />
                    </td>
                    <td className="createContestModalFieldEmptyCell"></td>
                  </tr>
                  <tr className="editProfileModalTableEmptyRow"></tr>
                  <tr>
                    <td colSpan={7}>
                      <input
                        className="createContestModalFullSizedInput"
                        type="text"
                        name="title"
                        placeholder="Contest title *"
                        value={inputs.title ? inputs.title : props.contestTitle}
                        onChange={handleChange}
                        required
                      />
                    </td>
                  </tr>
                  <tr className="editProfileModalTableEmptyRow"></tr>
                  <tr>
                    <td className="createContestModalFieldTitleCell">
                      <FormattedMessage id="gen_starting-date-caps" />
                    </td>
                    <td className="createContestModalFieldEmptyCell"></td>
                    <td className="createContestModalFieldTitleCell">
                      <FormattedMessage id="contest_create-deadline" />
                    </td>
                    <td className="createContestModalFieldEmptyCell"></td>
                    <td className="createContestModalFieldTitleCell">
                      <FormattedMessage id="gen_ending-date-caps" />
                    </td>
                    <td className="createContestModalFieldEmptyCell"></td>
                    <td className="createContestModalFieldTitleCell">
                      <FormattedMessage id="contest_create-max-admissions" />
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <input
                        className="createContestModalDateInput"
                        type="date"
                        name="startingDate"
                        value={
                          inputs.startingDate
                            ? inputs.startingDate
                            : props.startingDate
                        }
                        onChange={handleChange}
                        required
                      />
                    </td>
                    <td className="createContestModalFieldEmptyCell"></td>
                    <td>
                      <input
                        className="createContestModalDateInput"
                        type="date"
                        name="applicationsDeadline"
                        value={
                          inputs.applicationsDeadline
                            ? inputs.applicationsDeadline
                            : props.applicationsDeadline
                        }
                        required
                        onChange={handleChange}
                      />
                    </td>
                    <td className="createContestModalFieldEmptyCell"></td>
                    <td>
                      <input
                        className="createContestModalDateInput"
                        type="date"
                        name="endingDate"
                        value={
                          inputs.endingDate
                            ? inputs.endingDate
                            : props.endingDate
                        }
                        onChange={handleChange}
                        required
                      />
                    </td>
                    <td className="createContestModalFieldEmptyCell"></td>
                    <td>
                      <input
                        className="createContestModalDateInput"
                        type="number"
                        name="maxAdmission"
                        value={
                          inputs.maxAdmission
                            ? inputs.maxAdmission
                            : props.admissions
                        }
                        onChange={handleChange}
                        required
                      />
                    </td>
                  </tr>

                  <tr>
                    <td>
                      <input
                        type="button"
                        className="editProfileModalTableCancelButton"
                        onClick={handleClose}
                        value="cancel"
                      />
                    </td>
                    <td colSpan={5}></td>
                    <td>
                      <button
                        type="submit"
                        className="editProfileModalTableSaveButton"
                      >
                        Save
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
                    CONFIRMATION
                  </td>
                </tr>
                <tr className="changeStateConfirmationModalTextCell">
                  <td
                    colSpan={3}
                    className="changeStateConfirmationModalTextCell"
                  >
                    <p>
                      Do you want to change this project state to{" "}
                      <b>{alteredState}</b>?
                    </p>
                  </td>
                </tr>
                <tr>
                  <td className="changeStateConfirmationModalButtonCell">
                    <input
                      type="button"
                      className="changeStateConfirmationModalCancelButton"
                      onClick={handleCloseConfirmationModal}
                      value="cancel"
                    />
                  </td>
                  <td className="changeStateConfirmationModalSpaceCell"></td>
                  <td>
                    <input
                      type="button"
                      className="changeStateConfirmationModalYesButton"
                      onClick={() => changeContestState(alteredState)}
                      value="continue"
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </Modal>
        </div>
      </>
    </IntlProvider>
    </>
  );
}

export default ContestPageInfoBoxPA;
