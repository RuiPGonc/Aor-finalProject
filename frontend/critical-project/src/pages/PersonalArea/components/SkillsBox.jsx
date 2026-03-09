import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../../../stores/UserStore";

import InfoBalloon from "./InfoBalloon";
import Tooltip from "@mui/material/Tooltip";
import { MdOutlineEdit, MdClose } from "react-icons/md";
import { AiOutlinePlus } from "react-icons/ai";
import Modal from "react-bootstrap/Modal";
import Form from "react-bootstrap/Form";
import MySkillsRow from "./MySkillsRow";
import SuggestedSkillsRow from "./SuggestedSkillsRow";
import {
  getUserSkills,
  getAllSkills,
  getCategorySkills,
  removeSkill,
  addSkill,
} from "../../PersonalArea/actions/Skills";
import AddSkillForm from "./AddSkillForm";
import AddSkillFormV2 from "./AddSkillFormV2";
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../../translations/index";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function SkillsBox({ reload_father, page_userId }) {
  const [show, setShow] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const navigate = useNavigate();
  const userId = useStore((state) => state.userId);
  const token = useStore((state) => state.token);
  const profileComplete = useStore((state) => state.profileComplete);
  const [skill_categ, setSkill_categ] = useState([]);
  const [skillList_array, setSkillList_array] = useState([]);
  const [skillList_Obj, setSkillList_Obj] = useState([]);
  const [allSkillsList, setAllSkillsList] = useState([]);
  const [reload, setReload] = useState();
  const [categorySelected, setCategory] = useState();
  const [search, setSearch] = useState("");
  const locale = useStore((state) => state.language);

  //----------------------------------------

  const handleShow = () => setShow(true);
  const handleShowAlert = () => setShowAlert(true);

  // const handleClose = () => {
  //   setShow(false);
  //   reload_father()
  // };

  const handleCloseAlert = () => {
    setShowAlert(false);
    setShow(false);
    reload_father();
    setReload(true);
  };

  const handleSelect = (event) => {
    setCategory(event.target.value);
  };
  const handleReload = () => {
    // setReload(true);
  };

  //----------------------------------------

  useEffect(() => {
    if (!userId && profileComplete === false) {
      navigate("/", { replace: true });
    }
    //Skill do user----------
    let userSkill = new Array();
    getUserSkills(token, userId, page_userId, navigate).then((response) => {
      const result = response.map((obj) => ({
        skillName: obj.skillName,
        categoryname: obj.skillCategory.skillCategory,
      }));
      setSkillList_Obj(result);
      userSkill = result;
      const skillNames = response.map((obj) => obj.skillName);
      setSkillList_array(skillNames);

      //Categorias das skill------------
      getCategorySkills(token, userId, navigate).then((response) => {
        const categ = response.map((obj) => obj.skillCategory);
        setSkill_categ(categ);
      });

      //todas as skills-----------------
      getAllSkills(token, userId, navigate).then((response) => {
        const result = response.map((obj) => ({
          skillName: obj.skillName,
          categoryname: obj.skillCategory.skillCategory,
        }));

        //cria uma lista unificada
        const filtered = result.filter((skill) => {
          return !userSkill.some(
            (userSkillItem) =>
              userSkillItem.skillName === skill.skillName &&
              userSkillItem.categoryname === skill.categoryname
          );
        });
        setAllSkillsList(filtered);

        setReload(false);
      });
    });

    if (parseInt(page_userId, 10) !== userId) {
      document.getElementById("btn_edit_skills").style.display = "none";
    }
  }, [reload]);

  function addNewSkill(skill) {
    addSkill(token, userId, skill, navigate);
    const newList = [...skillList_Obj, skill];
    setSkillList_Obj(newList);
    removerElemento_AllSkills(skill);
  }
  const removerElemento_AllSkills = (skill) => {
    const novaLista = allSkillsList.filter((item) => item !== skill);
    setAllSkillsList(novaLista);
    handleReload();
  };

  function addNewSkill_Non_Listed_yet(skill) {
    const newList = [...skillList_Obj, skill];
    setSkillList_Obj(newList);
  }

  function remove_Skill(skill) {
    removeSkill(token, userId, skill.skillName, navigate);
    //atualizar a lista do Modal
    removerElemento_MySkill(skill);
    //atualizar a lista das Skills no Modal
    const newList = [...allSkillsList, skill];
    setAllSkillsList(newList);
    handleReload();
  }
  // Criar uma nova lista com todos os elementos, exceto o removido
  const removerElemento_MySkill = (skill) => {
    const novaLista = skillList_Obj.filter((item) => item !== skill);
    setSkillList_Obj(novaLista);
    const novaLista_ = skillList_array.filter((item) => item !== skill);
    setSkillList_array(novaLista_);
  };

  const handleSearch = (event) => {
    setSearch(event.target.value);
  };
  const filteredSkills = allSkillsList.filter((skill) => {
    const sugest_skills = `${skill.skillName || ""}`.toLowerCase();

    return sugest_skills.includes(search.toLowerCase());
  });

  return (
    <IntlProvider locale={locale} messages={languages[locale]}>
      <ToastContainer />

      <div>
        <div className="personalPageProficiencyBox">
          <table className="personalPageProficiencyTable">
            <tbody>
              <tr>
                <td className="personalPageProficiencyTableTitleCell">
                  SKILLS
                </td>
                <td
                  id="btn_edit_skills"
                  className="personalPageProficiencyTableIconCell"
                >
                  <Tooltip
                    title={<FormattedMessage id="skills_edit-tooltip" />}
                  >
                    <div>
                      <MdOutlineEdit onClick={handleShow} />
                    </div>
                  </Tooltip>
                </td>
              </tr>
              <tr>
                <td colSpan={2}>
                  {skillList_array.map((skill) => (
                    <InfoBalloon info={skill} />
                  ))}
                </td>
              </tr>
            </tbody>
          </table>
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
              <FormattedMessage id="skills_manage-skills" />
            </div>

            <div className="mySkillsDiv">
              <div className="editSkillModalLabel">
                <FormattedMessage id="skills_my-skills" />
              </div>
              <div className="mySkillsTableDiv">
                <table className="mySkillsTable">
                  <tbody>
                    {skillList_Obj.map((skill) => (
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
                <FormattedMessage id="skills_add-skills" />
              </div>
              <div className="editSkillSelectCategoryDiv">
                <Tooltip
                  title={
                    <FormattedMessage id="skills_choose-category-tooltip" />
                  }
                >
                  <Form.Select
                    className="editSkillsSelectSkillsCategory"
                    name="newSkill"
                    value={categorySelected}
                    onChange={handleSelect}
                  >
                    <option disabled selected>
                      <FormattedMessage id="skills_choose-category" />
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
                    </tr>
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
                  onSkillAdded={(skill) => addNewSkill_Non_Listed_yet(skill)}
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
              {/* <input
                className="modalFullCloseButton"
                type="button"
                value="close"
                onClick={handleShowAlert}
              /> */}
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

export default SkillsBox;
