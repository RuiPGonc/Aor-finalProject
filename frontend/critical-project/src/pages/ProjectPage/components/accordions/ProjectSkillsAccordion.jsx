import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../../../../stores/UserStore";

import Accordion from "react-bootstrap/Accordion";
import { MdOutlineEdit, MdClose, MdSouth } from "react-icons/md";
import { AiOutlinePlus } from "react-icons/ai";
import { Tooltip } from "@mui/material";
import InfoBalloon from "../../../PersonalArea/components/InfoBalloon";
import SuggestedSkillsRow from "../../../PersonalArea/components/SuggestedSkillsRow";
import MySkillsRow from "../../../PersonalArea/components/MySkillsRow";
import Modal from "react-bootstrap/Modal";
import Form from "react-bootstrap/Form";
import { addSkill } from "../../../PersonalArea/actions/Skills";
import AddSkillForm from "../../../PersonalArea/components/AddSkillForm";
import AddSkillFormV2 from "../../../PersonalArea/components/AddSkillFormV2";
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../../../translations/index";

import {
  getProjectSkills,
  removeProjSkill,
  addProjSkill,
} from "../../actions/applyProject";
import {
  getCategorySkills,
  getAllSkills,
} from "../../../PersonalArea/actions/Skills";
import { getProjectInfo } from "../../actions/actions";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function ProjectSkillsAccordion({
  skills,
  projectId,
  reload_father,
  memberType,
  state,
}) {
  const navigate = useNavigate();
  const userId = useStore((state) => state.userId);
  const token = useStore((state) => state.token);
  const profileComplete = useStore((state) => state.profileComplete);

  const [show, setShow] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [skillList, setSkillList] = useState([]);
  const [skill_categ, setSkill_categ] = useState([]);
  const [categorySelected, setCategory] = useState();
  const [reload, setReload] = useState();
  const [projSkillList, setProjSkillList] = useState([]);
  const [allSkillsList, setAllSkillsList] = useState([]);
  const [search, setSearch] = useState("");

  const locale = useStore((state) => state.language);

  //----------------------------------------
  const handleSelect = (event) => {
    setCategory(event.target.value);
  };

  const handleReload = () => {
    setReload(true);
  };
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
  //----------------------------------------

  useEffect(() => {
    if (!userId && profileComplete === false) {
      navigate("/", { replace: true });
    }

    setSkillList(skills);

    //Skill do proj-------
    let projSkill = new Array();
    getProjectSkills(token, userId, projectId, navigate).then((response) => {
      const result = response.map((obj) => ({
        skillName: obj.skillName,
        categoryname: obj.skillCategory.skillCategory,
      }));
      setProjSkillList(result);
      projSkill = result;
      // console.log(projSkill)

      //Categorias das skill--------
      getCategorySkills(token, userId, navigate).then((response) => {
        const categ = response.map((obj) => obj.skillCategory);
        setSkill_categ(categ);
      });

      //todas as skills--------
      getAllSkills(token, userId, navigate).then((response) => {
        const result = response.map((obj) => ({
          skillName: obj.skillName,
          categoryname: obj.skillCategory.skillCategory,
        }));

        const filtered = result.filter((skill) => {
          return !projSkill.some(
            (projSkillItem) =>
              projSkillItem.skillName === skill.skillName &&
              projSkillItem.categoryname === skill.categoryname
          );
        });
        setAllSkillsList(filtered);
      });
      setReload(false);
    });
  }, [skills, reload]);

  function remove_Skill(skill) {
    removeProjSkill(token, userId, projectId, skill.skillName, navigate).then(
      (response) => {
        if (typeof response !== "undefined" && response.status === 200) {
          //atualizar a lista do Modal
          removeElement_ProjectList(skill);
          addElement_skillList(skill);
        }
      }
    );
  }

  // Criar uma nova lista com todos os elementos, exceto o removido
  const removeElement_ProjectList = (skill) => {
    const novaLista = projSkillList.filter((item) => item !== skill);
    setProjSkillList(novaLista);
  };

  function addElement_skillList(skill) {
    const novaLista = [...allSkillsList, skill];
    setAllSkillsList(novaLista);
  }

  function addNewSkill(skill) {
    addProjSkill(token, userId, projectId, skill, navigate).then((response) => {
      if (typeof response !== "undefined" && response.status === 200) {
        addElement_ProjList(skill);
        removeElement_skillList(skill);
      }
    });
  }

  function removeElement_skillList(skill) {
    const novaLista = allSkillsList.filter((item) => item !== skill);
    setAllSkillsList(novaLista);
  }
  function addElement_ProjList(skill) {
    //atualizar a lista do Modal
    const novaLista = [...projSkillList, skill];
    setProjSkillList(novaLista);
  }

  const handleSearch = (event) => {
    setSearch(event.target.value);
    console.log(event.target.value);
    console.log(filteredSkills);
  };
  const filteredSkills = allSkillsList.filter((skill) => {
    const sugest_skills = `${skill.skillName || ""}`.toLowerCase();

    return sugest_skills.includes(search.toLowerCase());
  });

  const handleShowEditIcon = (type, state) => {
    if (type === "manager" && state === "1") {
      return (
        <Tooltip title="edit project description">
          <div>
            <MdOutlineEdit id="edit_btn3" onClick={handleShow} />
          </div>
        </Tooltip>
      );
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
                        <FormattedMessage id="skill_necessary-title" />
                      </td>
                      <td className="accordionHeaderIconCell">
                        <Tooltip title="edit project necessary skills">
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
                          {" "}
                          {skillList
                            ? skillList.map((skill) => (
                                <InfoBalloon info={skill} />
                              ))
                            : ""}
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
          >
            <div className="editSkillModalTableTitle">
              <FormattedMessage id="edit_project_skills" />
            </div>
            {/* <div className="modalCloseButtonX">
            <MdClose onClick={handleClose} />
          </div> */}

            <div className="mySkillsDiv">
              <div className="editSkillModalLabel">
                <FormattedMessage id="skill_necessary-title" />
              </div>
              <div className="mySkillsTableDiv">
                <table className="mySkillsTable">
                  <tbody>
                    {projSkillList.map((skill) => (
                      <MySkillsRow
                        title={skill.skillName}
                        category={skill.categoryname}
                        onClick={() => remove_Skill(skill)}
                      />
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="addNewSkillDiv">
              <div className="editSkillModalLabel">
                <FormattedMessage id="skill_necessary-add" />
              </div>
              <div className="editSkillSelectCategoryDiv">
                <Tooltip title="choose skill category">
                  <Form.Select
                    className="editSkillsSelectSkillsCategory"
                    name="newSkill"
                    value={categorySelected}
                    onChange={handleSelect}
                  >
                    <option disabled selected>
                      <FormattedMessage id="gen_category" />
                    </option>
                    {skill_categ.map((categ) => (
                      <option value={categ}>{categ}</option>
                    ))}
                  </Form.Select>
                </Tooltip>
              </div>

              <div className="editSkillSuggestedTableDiv">
                <table className="editSkillModalSuggestedTable">
                  <tbody>
                    <tr>
                      <th colSpan={2}>
                        <FormattedMessage id="skills_suggested" />
                      </th>
                    </tr>{" "}
                    {filteredSkills.map((skill) => {
                      if (
                        typeof categorySelected === "undefined" ||
                        skill.categoryname === categorySelected
                      ) {
                        return (
                          <SuggestedSkillsRow
                            title={skill.skillName}
                            onClick={() => addNewSkill(skill)}
                          />
                        );
                      }
                      return null;
                    })}
                  </tbody>
                </table>
              </div>
              <div onChange={handleSearch}>
                <AddSkillFormV2
                  category={categorySelected}
                  onSkillAdded={handleReload}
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

export default ProjectSkillsAccordion;
