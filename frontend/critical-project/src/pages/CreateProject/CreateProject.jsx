import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../../stores/UserStore";

import "./CreateProject.css";
import "../ShowTask/ShowTask.css";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Form from "react-bootstrap/Form";
import { Tooltip } from "@mui/material";
import { MdOutlineEdit, MdClose } from "react-icons/md";
import { BsCaretDownFill, BsEyeFill } from "react-icons/bs";
import EmptyPrerequisite from "../ShowTask/components/EmptyPrerequisite";
import Modal from "react-bootstrap/Modal";
import SuggestedInterestsRow from "../PersonalArea/components/SuggestedInterestsRow";
import AddInterestForm from "../PersonalArea/components/AddInterestForm";
import AddInterestFormv2 from "../PersonalArea/components/AddInterestFormv2";
import MyInterestsRow from "../PersonalArea/components/MyInterestsRow";
import CreateProjectKeyword from "./components/CreateProjectKeyword";
import { getWorkPlaces } from "../Welcome/actions/actions";
import { performNewProject } from "./actions/actions";
import { getallInterests } from "../PersonalArea/actions/addInterest";
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../translations/index";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function CreateProject(props) {
  const navigate = useNavigate();
  const userId = useStore((state) => state.userId);
  const token = useStore((state) => state.token);
  const profileComplete = useStore((state) => state.profileComplete);

  const [inputs, setInputs] = useState({});
  const [show, setShow] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [lab, setlab] = useState([]);
  const [selectedWorkplace, setSelectedWorkplace] = useState("-");
  const [reload, setReload] = useState([]);
  const [interests, setInterests] = useState([]);
  const [myKeyWords, setmyKeyWords] = useState([]);
  const [search, setSearch] = useState("");
  const locale = useStore((state) => state.language);

  useEffect(() => {
    if (!userId && profileComplete === false) {
      navigate("/", { replace: true });
    }
    getWorkPlaces(token, userId, navigate).then((response) => {
      setlab(response);
    });
    getallInterests(token, userId, navigate).then((response) => {
      const interests = response.map((obj) => obj.interest);
      setInterests(interests);
    });
    setReload(false);
  }, [reload]);

  const handleChange = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setInputs((values) => ({ ...values, [name]: value }));
  };

  function handleShow(e) {
    e.stopPropagation();
    setShow(true);
  }
  const handleShowAlert = () => setShowAlert(true);

  function goToHomepage() {
    navigate("/home", { replace: true });
  }

  const handleCloseAlert = () => {
    setShowAlert(false);
    setShow(false);
  };

  const handleWorkplaceChange = (event) => {
    setSelectedWorkplace(event.target.value);
    handleChange(event);
  };
  function addNewKeyWord(interest) {
    if (!myKeyWords.includes(interest)) {
      setmyKeyWords((values) => [...values, interest]);

      const novaLista = interests.filter((item) => item !== interest);
      setInterests(novaLista);
    }

    //setReload(true);
  }

  function remove_KeyWords(interest) {
    setmyKeyWords((values) => values.filter((keyword) => keyword !== interest));

    const newList = [...interests, interest];
    setInterests(newList);
    // setReload(true);
  }

  function handleReload(word) {
    if (!myKeyWords.includes(word)) {
      setmyKeyWords((values) => [...values, word]);
    }
    //setReload(true);
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    console.log(inputs.numMembers);
    if (myKeyWords.length === 0) {
      toast.warning("You must define at least one keyword for project.", {
        position: toast.POSITION.TOP_LEFT,
        className: "toast-message",
        hideProgressBar: true,
        autoClose: 3000,
      });
    } else {
      let proj;
      if (
        inputs.numMembers === "" ||
        typeof inputs.numMembers === "undefined"
      ) {
        proj = { ...inputs, numMembers: "4", keyWords: myKeyWords };
      } else {
        proj = { ...inputs, keyWords: myKeyWords };
      }

      performNewProject(token, userId, proj, navigate).then((response) => {
        setInputs("");
        setSelectedWorkplace("");
        //na responsta vem o id do projeto
        navigate(`/project-page/${response}&`);
      });
    }
  };

  const handleSearch = (event) => {
    setSearch(event.target.value);
  };
  const filteredInterests = interests.filter((int) => {
    const interest = `${int || ""}`.toLowerCase();

    return interest.includes(search.toLowerCase());
  });

  return (
    <>
      <ToastContainer />
      <IntlProvider locale={locale} messages={languages[locale]}>
        <div id="createProjectGeneralContainer">
          <Header pageName="CREATE PROJECT" />
          <main id="createProjectMain">
            <form onSubmit={handleSubmit}>
              <div className="showTaskContainerSizer">
                <div className="taskInfoMainContainer">
                  <div className="showTaskTopBox">
                    <table className="showTaskFullWidthGrid">
                      <tbody>
                        <tr>
                          <td className="showTaskLabelCell">
                            <FormattedMessage id="create_project-name" />
                          </td>
                          <td></td>
                          <td className="showTaskLabelCell">
                            <FormattedMessage id="create_project-lab" />
                          </td>
                        </tr>
                        <tr>
                          <td className="showTaskNameCell">
                            <input
                              onChange={handleChange}
                              name="name"
                              className="createTaskNameInput"
                              type="text"
                              value={inputs.name || ""}
                              required
                            />
                          </td>
                          <td></td>
                          <td className="showTaskStateCell">
                            <Form.Select
                              className="createTaskLaboratorySelect"
                              name="workPlace"
                              value={selectedWorkplace || "-"}
                              onChange={handleWorkplaceChange}
                              required
                            >
                              <option disabled selected>
                                -
                              </option>
                              {lab.map((place) => (
                                <option value={place.local}>
                                  {place.local}
                                </option>
                              ))}
                            </Form.Select>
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
                              className="createProjectDescriptionInput"
                              value={inputs.description || ""}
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
                            <FormattedMessage id="create_project-keywords" />
                          </td>
                          <td className="showTaskLabelIconCell">
                            <Tooltip title="edit project keywords">
                              <div>
                                <MdOutlineEdit onClick={handleShow} />
                              </div>
                            </Tooltip>
                          </td>
                          <td></td>
                          <td className="showTaskLabelCell">
                            <FormattedMessage id="create_project-members" />
                          </td>
                        </tr>
                        <tr>
                          <td colSpan={2} className="createProjectKeywordsCell">
                            <div className="createProjectKeywordsInputDiv">
                              <table className="showExternalExecutantsDropdownHeader">
                                <tbody>
                                  <tr>
                                    <td>
                                      <input
                                        type="text"
                                        value="show keywords"
                                        disabled
                                      />
                                    </td>
                                    <td className="showDropContentIconCell">
                                      <BsEyeFill />
                                    </td>
                                  </tr>
                                </tbody>
                              </table>
                            </div>
                            <div className="createProjectKeywordsOptions">
                              {myKeyWords.length === 0 ? (
                                <EmptyPrerequisite />
                              ) : (
                                myKeyWords.map((words) => (
                                  <CreateProjectKeyword
                                    keyword={words}
                                    onClick={() => remove_KeyWords(words)}
                                  />
                                ))
                              )}
                            </div>
                          </td>
                          <td></td>
                          <td className="showTaskStateCell">
                            <input
                              onChange={handleChange}
                              name="numMembers"
                              className="createProjectMembersInput"
                              type="number"
                              min="1"
                              defaultValue="4"
                              placeholder="4"
                              value={inputs.numMembers}
                              required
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
                          </td>
                          <td></td>
                          <td className="showTaskButtonCell"></td>
                          <td></td>
                          <td className="showTaskButtonCell"></td>
                          <td></td>
                          <td className="createProjectButtonCell">
                            <input
                              className="createProjectButton"
                              type="submit"
                              value="Create Project"
                            />
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </form>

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
                  <FormattedMessage id="create_project_modal-keywords-title" />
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
                        {myKeyWords.map((words) => (
                          <MyInterestsRow
                            title={words}
                            onClick={() => remove_KeyWords(words)}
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
                        {filteredInterests.map((interest) => (
                          <SuggestedInterestsRow
                            title={interest}
                            onClick={() => addNewKeyWord(interest)}
                          />
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div onChange={handleSearch}>
                    <AddInterestForm
                      onInterstAdded={(keyWord) => handleReload(keyWord)}
                      placeholder="Enter new keyword"
                      fromProject={true}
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
          </main>
          <Footer />
        </div>
      </IntlProvider>
    </>
  );
}
export default CreateProject;
