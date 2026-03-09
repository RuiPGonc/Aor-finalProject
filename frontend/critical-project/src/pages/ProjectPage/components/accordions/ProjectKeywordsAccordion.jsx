import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../../../../stores/UserStore";

import Accordion from "react-bootstrap/Accordion";
import { MdOutlineEdit, MdClose } from "react-icons/md";
import { AiOutlinePlus } from "react-icons/ai";
import InfoBalloon from "../../../PersonalArea/components/InfoBalloon";
import Modal from "react-bootstrap/Modal";
import { Tooltip } from "@mui/material";
import SuggestedInterestsRow from "../../../PersonalArea/components/SuggestedInterestsRow";
import MyInterestsRow from "../../../PersonalArea/components/MyInterestsRow";
import AddInterestForm from "../../../PersonalArea/components/AddInterestForm";
import AddInterestFormv2 from "../../../PersonalArea/components/AddInterestFormv2";
import { getallInterests } from "../../../PersonalArea/actions/addInterest";
import { addNewKeyWord, removeKeyWord } from "../../actions/applyProject";
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../../../translations/index";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function ProjectKeywordsAccordion({
  keywords,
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
  const locale = useStore((state) => state.language);

  const [keyWord, setKeyWords] = useState([keywords]);
  const [search, setSearch] = useState("");

  const [suggestedInterests, setsuggestedInterests] = useState([]);
  const [reload, setReload] = useState();

  //------------------------
  function handleShow(e) {
    e.stopPropagation();
    setShow(true);
  }
  const handleShowAlert = () => setShowAlert(true);
  // const handleClose = () => {
  //   console.log("CLOSE MODAL");
  //   setShow(false);
  //   reload_father();
  // };
  const handleCloseAlert = () => {
    setShowAlert(false);
    setShow(false);
    reload_father();
  };

  //----------------------

  useEffect(() => {
    if (!userId && profileComplete === false) {
      navigate("/", { replace: true });
    }

    setKeyWords(keywords);
  }, [keywords]);

  useEffect(() => {
    getallInterests(token, userId, navigate).then((response) => {
      const interests = response.map((obj) => obj.interest);

      //unificar a lsita de sugestões
      const filteredInterests = interests.filter((interest) => {
        return !keywords.includes(interest);
      });
      setsuggestedInterests(filteredInterests);
    });

    setReload(false);
  }, []);

  const handleReload = () => {
    setReload(true);
  };
  const update_myKeywords = (newInterest) => {
    const newList = [...keyWord, newInterest];
    setKeyWords(newList);
  };
  const update_SuggestedKeywords = (newInterest) => {
    const newList = [...suggestedInterests, newInterest];
    setsuggestedInterests(newList);
  };

  function addNewKeyword(word) {
    addNewKeyWord(token, userId, projectId, false, word, navigate).then(
      (response) => {
        if (typeof response !== "undefined" && response.status === 200) {
          update_myKeywords(word);
          remove_KeyWord_SuggestedInt(word);
        }
      }
    );
  }

  function remove_KeyWord_SuggestedInt(word) {
    const novaLista = suggestedInterests.filter((item) => item !== word);
    setsuggestedInterests(novaLista);
  }

  function remove_KeyWords(word) {
    removeKeyWord(token, userId, projectId, word, navigate).then((response) => {
      if (typeof response !== "undefined" && response.status === 200) {
        removerElemento(word);
        update_SuggestedKeywords(word);
      }
    });
  }
  const removerElemento = (word) => {
    const novaLista = keyWord.filter((item) => item !== word);
    setKeyWords(novaLista);
  };

  const handleSearch = (event) => {
    setSearch(event.target.value);
  };
  const filteredInterests = suggestedInterests.filter((int) => {
    const interest = `${int || ""}`.toLowerCase();

    return interest.includes(search.toLowerCase());
  });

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
                        <FormattedMessage id="create_project-keywords" />
                      </td>
                      <td className="accordionHeaderIconCell">
                        <Tooltip title="edit project keywords">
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
                      <tr>
                        <td colSpan={2}>
                          {keyWord.map((word) => (
                            <InfoBalloon info={word} />
                          ))}
                        </td>
                      </tr>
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
              <FormattedMessage id="edit_project_keywords" />
            </div>
            {/* <div className="modalCloseButtonX">
            <MdClose onClick={handleClose} />
          </div> */}

            <div className="mySkillsDiv">
              <div className="editSkillModalLabel">
                <FormattedMessage id="create_project_modal-project-keywords" />
              </div>
              <div className="mySkillsTableDiv">
                <table className="mySkillsTable">
                  <tbody>
                    {keyWord.map((word) => (
                      <MyInterestsRow
                        title={word}
                        onClick={() => remove_KeyWords(word)}
                      />
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="addNewSkillDiv">
              <div className="editSkillModalLabel">
                <FormattedMessage id="create_project_modal-add-keywords" />
              </div>
              <div className="editSkillSelectCategoryDiv"></div>

              <div className="editSkillSuggestedTableDiv">
                <table className="editSkillModalSuggestedTable">
                  <tbody>
                    <tr>
                      <th colSpan={2}>
                        <FormattedMessage id="create_project_modal-suggested-keywords" />
                      </th>
                    </tr>

                    {filteredInterests.map((word) => (
                      <SuggestedInterestsRow
                        title={word}
                        onClick={() => addNewKeyword(word)}
                      />
                    ))}
                  </tbody>
                </table>
              </div>
              {/* <AddInterestForm
              placeholder="Enter new keyword"
              onInterstAdded={(newInterest) => update_myKeywords(newInterest)}
              projectId={projectId}
            /> */}
              <div onChange={handleSearch}>
                <AddInterestFormv2
                  label={
                    <FormattedMessage id="create_project_modal-new-keyword" />
                  }
                  placeholder="Add new keyword..."
                  onInterstAdded={(newInterest) =>
                    update_myKeywords(newInterest)
                  }
                  projectId={projectId}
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

export default ProjectKeywordsAccordion;
