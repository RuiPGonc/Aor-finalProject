import React, { useState, useEffect } from "react";
import Tooltip from "@mui/material/Tooltip";
import { MdOutlineEdit } from "react-icons/md";
import Form from "react-bootstrap/Form";
import Modal from "react-bootstrap/Modal";
import { useStore } from "../../../stores/UserStore";
import { useNavigate } from "react-router-dom";
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../../translations/index";

import ManageTeamRowEffectiveMember from "../../ProjectPage/components/projectInfoBox/ManageTeamRowEffectiveMember";
import EditProjectModalSearchBar from "../../ProjectPage/components/projectInfoBox/EditProjectModalSearchBar";
import { changeContestStatus, editContest } from "../actions/actions";
import { getContestStates } from "../actions/getContestStates";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function ContestPageInfoBoxApply(props) {
  const [show, setShow] = useState(false);
  const handleShow = () => setShow(true);
  const [alteredState, setAlteredState] = useState({});
  const [reload, setReload] = useState();
  const navigate = useNavigate();
  const userId = useStore((state) => state.userId);
  const token = useStore((state) => state.token);
  const [stateValue, setStateValue] = useState();
  const [contestStates, setContestStates] = useState([]);
  const locale = useStore((state) => state.language);

  const [inputs, setInputs] = useState({});
  const handleChange = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setInputs((values) => ({ ...values, [name]: value }));
  };

  const handleClose = () => {
    console.log("CLOSE MODAL");
    setShow(false);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    console.log(inputs);
    setInputs("");
  };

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
  }, [reload, props.state]);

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

  return (
    <IntlProvider locale={locale} messages={languages[locale]}>
          <ToastContainer />

      <>
        <div className="contestPageInfoBoxApply">
          <table className="projectInfoBoxTitleTableML">
            <tbody>
              <tr>
                <td className="projectInfoBoxTitleTableTitleCellML">
                  <h1 className="contestPageInfoBoxTitle">
                    {props.contestTitle}
                  </h1>
                </td>
                <td className="projectInfoBoxTitleTableIconCellML"></td>
              </tr>
            </tbody>
          </table>
          <table className="contestInfoStateTable">
            <tbody>
              <tr>
                <td className="projectInfoInputStateCell">
                  <input
                    className="contestInfoInputState"
                    value={stateDescription(stateValue)}
                    disabled
                  />
                </td>
              </tr>
            </tbody>
          </table>
          <div className="contestDatesContainer">
            {/* <input type="text" className="contestInfoBoxStateApply" defaultValue={props.contestState} disabled/> */}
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
                    <input
                      type="date"
                      defaultValue={props.startingDate}
                      disabled
                    />
                  </td>
                </tr>
                <tr>
                  <td className="contestDatesContainerTitleCell">
                  <FormattedMessage id="contest_create-deadline" />:
                  </td>
                  <td className="contestDatesContainerContentCell">
                    <input
                      type="date"
                      defaultValue={props.applicationsDeadline}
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
                      defaultValue={props.endingDate}
                      disabled
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </>
    </IntlProvider>
  );
}

export default ContestPageInfoBoxApply;
