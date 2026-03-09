import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../../stores/UserStore";
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../translations/index";

import Modal from "react-bootstrap/Modal";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import "./CreateContest.css";
import { Tooltip } from "@mui/material";
import { performNewContest } from "./actions/actions";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function CreateContest() {
  const navigate = useNavigate();
  const userId = useStore((state) => state.userId);
  const token = useStore((state) => state.token);
  const profileComplete = useStore((state) => state.profileComplete);
  const contestManager = useStore((state) => state.contestManager);
  const locale = useStore((state) => state.language);

  const [inputs, setInputs] = useState({});
  const handleChange = (event) => {
    const name = event.target.name;
    const value = event.target.value;

    if (
      name === "openTimeContest" ||
      name === "closeTimeApply" ||
      name === "closeTimeContest"
    ) {
      const date = new Date(value);
      const date_formated = `${date.getDate().toString().padStart(2, "0")}-${(
        date.getMonth() + 1
      )
        .toString()
        .padStart(2, "0")}-${date.getFullYear()}`;
      setInputs((values) => ({ ...values, [name]: date_formated }));
    } else {
      setInputs((values) => ({ ...values, [name]: value }));
    }
  };

  useEffect(() => {
    if (!userId && profileComplete === false && contestManager === true) {
      navigate("/", { replace: true });
    }
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const dates_ok = checkDates();
    if (dates_ok) {
      console.log(inputs);
      performNewContest(token, userId, inputs, navigate).then((response) => {
        if (typeof response === "number") {
          navigate(`/contest-page/${response}/${false}`); //o fetch traz o id do concurso na resposta
        }
      });
      setInputs("");
    }
  };

  function checkDates() {
    console.log(inputs);
    if (
      typeof inputs.openTimeContest === "undefined" ||
      typeof inputs.closeTimeApply === "undefined" ||
      typeof inputs.closeTimeContest === "undefined"
    ) {
      toast.warning("You must fill all the required dates", {
        position: toast.POSITION.TOP_LEFT,
        className: "toast-message",
        hideProgressBar: true,
        autoClose: 3000,
      });
      return false;
    }
    const openDate = new Date(convertString_to_Date(inputs.openTimeContest));
    const closeApply = new Date(convertString_to_Date(inputs.closeTimeApply));
    const closeContest = new Date(
      convertString_to_Date(inputs.closeTimeContest)
    );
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
        "There are problems with the dates. Please check the cronology of the selected dates.\n The Ending Date can't be set to before the Applications Deadline."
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

  function convertString_to_Date(dateString) {
    console.log(dateString);
    const dateParts = dateString.split("T")[0].split("-");

    const year = parseInt(dateParts[2], 10);
    const month = parseInt(dateParts[1], 10) - 1; // Os meses em JavaScript são baseados em zero (janeiro é 0)
    const day = parseInt(dateParts[0], 10);

    return new Date(year, month, day);
  }

  function goToHomepage() {
    navigate("/home", { replace: true });
  }

  return (
    <><ToastContainer />
    <IntlProvider locale={locale} messages={languages[locale]}>
      <div id="showTaskGeneralContainer">
        <Header pageName={<FormattedMessage id="page_name-create-contest" />} />
        <main id="showTaskMain">
          <form onSubmit={handleSubmit}>
            <div className="showTaskContainerSizer">
              <div className="taskInfoMainContainer">
                <div className="showTaskTopBox">
                  <table className="showTaskFullWidthGrid">
                    <tbody>
                      <tr>
                        <td className="showTaskLabelCell">
                          <FormattedMessage id="contest_create-title" />
                        </td>
                      </tr>
                      <tr>
                        <td className="showTaskNameCell">
                          <input
                            onChange={handleChange}
                            name="title"
                            className="createContestNameInput"
                            type="text"
                            value={inputs.title || ""}
                            required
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
                            name="details"
                            className="createContestDescriptionInput"
                            value={inputs.details || ""}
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
                          <FormattedMessage id="gen_starting-date-caps" />
                        </td>
                        <td></td>
                        <td className="showTaskLabelCell">
                          <FormattedMessage id="contest_create-deadline" />
                        </td>
                        <td></td>
                        <td className="showTaskLabelCell">
                          <FormattedMessage id="gen_ending-date-caps" />
                        </td>
                        <td></td>
                        <td className="showTaskLabelCell">
                          <FormattedMessage id="contest_create-max-accepted" />
                        </td>
                      </tr>
                      <tr>
                        <td className="showTaskStartingDateCell">
                          <input
                            onChange={handleChange}
                            name="openTimeContest"
                            className="createContestDateInput"
                            type="date"
                          />
                        </td>
                        <td></td>
                        <td className="showTaskStartingDateCell">
                          <input
                            onChange={handleChange}
                            name="closeTimeApply"
                            className="createContestDateInput"
                            type="date"
                          />
                        </td>
                        <td></td>
                        <td className="showTaskStartingDateCell">
                          <input
                            onChange={handleChange}
                            name="closeTimeContest"
                            className="createContestDateInput"
                            type="date"
                          />
                        </td>
                        <td></td>
                        <td className="showTaskStartingDateCell">
                          <input
                            onChange={handleChange}
                            name="num_of_projects"
                            className="createContestNumberInput"
                            type="number"
                            min={1}
                          />
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className="createProjectButtonsBox">
                  <table className="showTaskFullWidthGrid">
                    <tbody>
                      <tr>
                        <td className="showTaskButtonCell">
                          <button
                            className="showTaskBackButton"
                            onClick={goToHomepage}
                          >
                            <FormattedMessage id="gen_cancel" />
                          </button>
                          {/* <input
                          className="showTaskBackButton"
                          type="button"
                          value="cancel"
                        /> */}
                        </td>
                        <td></td>
                        <td className="showTaskButtonCell"></td>
                        <td></td>
                        <td className="createContestButtonCell">
                          <input
                            className="createContestSaveButton"
                            type="submit"
                            value="Create Contest"
                          />
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </form>
        </main>
        <Footer />
      </div>
    </IntlProvider>
    </>
  );
}
export default CreateContest;
