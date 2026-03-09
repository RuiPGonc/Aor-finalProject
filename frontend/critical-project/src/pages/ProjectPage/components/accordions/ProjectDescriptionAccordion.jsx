import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../../../../stores/UserStore";

import Accordion from "react-bootstrap/Accordion";
import { MdOutlineEdit } from "react-icons/md";
import { Tooltip } from "@mui/material";
import Modal from "react-bootstrap/Modal";
import { editDescription } from "../../actions/applyProject";
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../../../translations/index";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function ProjectDescriptionAccordion({
  description,
  projectId,
  updateDescription,
  memberType,
  state,
}) {
  const navigate = useNavigate();
  const userId = useStore((state) => state.userId);
  const token = useStore((state) => state.token);
  const profileComplete = useStore((state) => state.profileComplete);
  const locale = useStore((state) => state.language);

  useEffect(() => {
    if (!userId && profileComplete === false) {
      navigate("/", { replace: true });
    }
  }, []);

  function editProjectDescription(e) {
    e.stopPropagation();
    console.log("EDITS PROJECT DESCRIPTION");
  }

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

  const handleShowEditIcon = (type, state) => {
    if (type === "manager" && state === "1") {
      return <MdOutlineEdit id="edit_btn3" onClick={handleShow} />;
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    console.log(inputs.description);
    editDescription(
      token,
      userId,
      projectId,
      inputs.description,
      navigate
    ).then((response) => {
      if (typeof response !== "undefined" && response.status === 200) {
        setInputs("");
        updateDescription(inputs.description);
        handleClose();
      }
    });
  };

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
                      <td className="accordionHeaderTitleCell">
                      <FormattedMessage id="project_description-title" />
                      </td>
                      <td className="accordionHeaderIconCell">
                        <Tooltip title="edit project description">
                          <div>{handleShowEditIcon(memberType, state)}</div>
                        </Tooltip>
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
            size="lg"
            centered
            // onHide={handleClose}
          >
            <form onSubmit={handleSubmit}>
              <table className="editProfileModalTable">
                <tbody>
                  <tr>
                    <td
                      colSpan={3}
                      className="editProfileModalTableLeftColumn editProfileModalTableTitleCell"
                    >
                      <FormattedMessage id="edit_project_description-title" />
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
                        defaultValue={description}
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

export default ProjectDescriptionAccordion;
