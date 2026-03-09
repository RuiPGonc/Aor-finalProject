import { useParams, useNavigate } from "react-router-dom";
import React, { useEffect, useState } from "react";
import { useStore } from "../../../stores/UserStore";
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../../translations/index";

import Accordion from "react-bootstrap/Accordion";
import { MdOutlineEdit } from "react-icons/md";
import { Tooltip } from "@mui/material";
import Modal from "react-bootstrap/Modal";
import { editContestDetais_Rules } from "../actions/actions";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function ContestDescriptionAccordion({
  description,
  contestId,
  reload_father,
  state,
}) {
  const navigate = useNavigate();
  const userId = useStore((state) => state.userId);
  const token = useStore((state) => state.token);
  const profileComplete = useStore((state) => state.profileComplete);
  const contestManager = useStore((state) => state.contestManager);
  const locale = useStore((state) => state.language);

  const [show, setShow] = useState(false);
  const [inputs, setInputs] = useState({});
  const handleChange = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setInputs((values) => ({ ...values, [name]: value }));
  };

  function handleShow(e) {
    e.stopPropagation();
    setShow(true);
  }

  const handleClose = () => {
    console.log("CLOSE MODAL");
    setShow(false);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    let detais_toFetch = inputs.description;
    if (typeof detais_toFetch == "undefined" || detais_toFetch === "") {
      detais_toFetch = description;
    }

    console.log(detais_toFetch);
    const objet_toFetch = {
      details: detais_toFetch,
    };
    editContestDetais_Rules(
      token,
      userId,
      contestId,
      objet_toFetch,
      true,
      navigate
    );
    setInputs("");
    reload_father();
    setShow(false);
  };

  function showEditIcon(contestState) {
    if (contestState === "Planning") {
      return (
        <Tooltip title="edit contest description">
          <div>
            <MdOutlineEdit onClick={handleShow} />
          </div>
        </Tooltip>
      );
    }
  }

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
                      <td className="accordionHeaderTitleCell"><FormattedMessage id="create_project-description" /></td>
                      <td className="accordionHeaderIconCell">
                        {showEditIcon(state)}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </Accordion.Header>
              <Accordion.Body>{description}</Accordion.Body>
            </Accordion.Item>
          </Accordion>
        </div>
        {/* --- MODAL --- */}
        <div>
          <Modal
            contentClassName="modalBox"
            className="editProfileModal"
            show={show}
            size="xl"
            centered
          >
            <form onSubmit={handleSubmit}>
              <table className="editProfileModalTable">
                <tbody>
                  <tr>
                    <td
                      colSpan={3}
                      className="editProfileModalTableLeftColumn editProfileModalTableTitleCell"
                    >
                      <FormattedMessage id="contest_edit-description" />
                    </td>
                  </tr>
                  <tr className="editProfileModalTableEmptyRow">
                    <td colSpan={3}></td>
                  </tr>
                  <tr>
                    <td colSpan={3}>
                      <textarea
                        className="editProjectDescriptionModal"
                        type="text"
                        placeholder=". . ."
                        name="description"
                        value={
                          inputs.description ? inputs.description : description
                        }
                        onChange={handleChange}
                      />
                    </td>
                  </tr>
                  <tr>
                    <td className="editProfileModalTableLeftColumn">
                      <input
                        type="button"
                        className="editProfileModalTableCancelButton"
                        onClick={handleClose}
                        value="Close"
                      />
                    </td>
                    <td></td>
                    <td className="editProfileModalTableRightColumn">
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
      </div>
    </IntlProvider>
  );
}

export default ContestDescriptionAccordion;
