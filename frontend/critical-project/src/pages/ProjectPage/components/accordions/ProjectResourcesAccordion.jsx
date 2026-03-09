import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../../../../stores/UserStore";
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../../../translations/index";

import Accordion from "react-bootstrap/Accordion";
import { MdOutlineEdit, MdClose } from "react-icons/md";
import { Tooltip } from "@mui/material";
import Form from "react-bootstrap/Form";
import ResourcesListRow from "./ResourcesListRow";
import Modal from "react-bootstrap/Modal";
import EditProjectResourcesRow from "./EditProjectResourcesRow";

import SuggestedSkillsRow from "../../../PersonalArea/components/SuggestedSkillsRow";
import AddSkillForm from "../../../PersonalArea/components/AddSkillForm";
import AddResourceForm from "./addResourceForm";
import MySkillsRow from "../../../PersonalArea/components/MySkillsRow";
import { addNewResource, removeProjResource } from "../../actions/applyProject";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function ProjectResourcesAccordion({
  resources,
  reload_father,
  projectId,
  memberType,
  state,
}) {
  const [show, setShow] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const navigate = useNavigate();
  const userId = useStore((state) => state.userId);
  const token = useStore((state) => state.token);
  const profileComplete = useStore((state) => state.profileComplete);
  const [search, setSearch] = useState("");
  const locale = useStore((state) => state.language);

  const [resourcesList, setResourcesList] = useState([]);

  //------------------------------
  function handleShow(e) {
    e.stopPropagation();
    setShow(true);
  }
  const handleShowAlert = () => setShowAlert(true);
  const handleCloseAlert = () => {
    setShowAlert(false);
    setShow(false);
    reload_father();
  };

  //------------------------------

  useEffect(() => {
    if (!userId && profileComplete === false) {
      navigate("/", { replace: true });
    }

    console.log(resources);
    if (resources) {
      setResourcesList(resources);
    } else {
      setResourcesList([]);
    }
    console.log(resources);
  }, [resources]);

  function remove_Resource(resource) {
    removeProjResource(token, userId, projectId, resource, navigate).then(
      (response) => {
        if (typeof response !== "undefined" && response.status === 200) {
          removerElemento(resource);
        }
      }
    );
  }
  const removerElemento = (resource) => {
    const novaLista = resourcesList.filter((item) => item !== resource);
    setResourcesList(novaLista);
  };

  function add_NewResource(resource) {
    addNewResource(token, userId, projectId, resource, navigate).then(
      (response) => {
        if (typeof response !== "undefined" && response.status === 200) {
          const newList = [...resourcesList, resource];
          setResourcesList(newList);
        }
      }
    );
  }

  //todo esta sugestão não faz sentido
  // const handleSearch = (event) => {
  //   setSearch(event.target.value);
  // };
  // const filteredResources = resourcesList.filter((res) => {
  //   const resource_ = `${res || ''}`.toLowerCase();

  //   return resource_.includes(search.toLowerCase())
  // });

  const handleShowEditIcon = (type, state) => {
    if (type === "manager" && state === "1") {
      return <MdOutlineEdit id="edit_btn3" onClick={handleShow} />;
    }
  };

  return (
    <IntlProvider locale={locale} messages={languages[locale]}>
      <ToastContainer />
      <div>
        <div className="accordionContainer">
          <Accordion alwaysOpen>
            <Accordion.Item eventKey="0">
              <Accordion.Header>
                <table className="accordionHeaderTable">
                  <tbody>
                    <tr>
                      <td className="accordionHeaderTitleCell">
                        <FormattedMessage id="resource_necessary-title" />
                      </td>
                      <td className="accordionHeaderIconCell">
                        <Tooltip title="edit project necessary resources">
                          <div>{handleShowEditIcon(memberType, state)}</div>
                        </Tooltip>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </Accordion.Header>
              <Accordion.Body>
                <div className="accordionBalloonContainer">
                  <table className="personalPageProficiencyTable">
                    <tbody>
                      {resourcesList
                        ? resourcesList.map((res) => (
                            <ResourcesListRow name={res} />
                          ))
                        : ""}
                    </tbody>
                  </table>
                </div>
              </Accordion.Body>
            </Accordion.Item>
          </Accordion>
        </div>

        {/* --- MODAL --- */}
        <div>
          <Modal
            contentClassName="modalBox"
            className="editSkillModal "
            show={show}
            size="lg"
            centered
            // onHide={handleClose}
          >
            <div className="editSkillModalTableTitle">
              <FormattedMessage id="edit_project_resources" />
            </div>
            {/* <div className="modalCloseButtonX">
            <MdClose onClick={handleClose} />
          </div> */}
            <div className="addNewSkillDiv">
              <div className="editResourceTableDiv">
                <table className="editSkillModalSuggestedTable">
                  <tbody>
                    <tr>
                      <th colSpan={2}>
                        <FormattedMessage id="resource_necessary-title" />
                      </th>
                    </tr>
                    {resourcesList
                      ? resourcesList.map((res) => (
                          <EditProjectResourcesRow
                            title={res}
                            onClick={() => remove_Resource(res)}
                          />
                        ))
                      : ""}
                  </tbody>
                </table>
              </div>
              {/* <div onChange={handleSearch}> */}
              <div>
                <AddResourceForm
                  onResourceAdded={(resourece) => add_NewResource(resourece)}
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
            </div>
          </Modal>
        </div>
      </div>
    </IntlProvider>
  );
}

export default ProjectResourcesAccordion;
