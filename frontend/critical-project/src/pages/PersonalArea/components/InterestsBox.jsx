import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../../../stores/UserStore";

import InfoBalloon from "./InfoBalloon";
import Tooltip from "@mui/material/Tooltip";
import { MdOutlineEdit, MdClose } from "react-icons/md";
import { AiOutlinePlus } from "react-icons/ai";
import Modal from "react-bootstrap/Modal";
import SuggestedInterestsRow from "./SuggestedInterestsRow";
import MyInterestsRow from "./MyInterestsRow";
import AddInterestForm from "./AddInterestForm";
import AddInterestFormv2 from "./AddInterestFormv2";
import {
  getUserInterests,
  getallInterests,
  removeUserInterests,
  addUserInterests,
} from "../actions/addInterest";
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../../translations/index";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function InterestsBox(props) {
  const navigate = useNavigate();
  const userId = useStore((state) => state.userId);
  const token = useStore((state) => state.token);
  const [interestsList_array, setInterestsList_array] = useState([]);
  const [allInterests, setAllInterests] = useState([]);
  const profileComplete = useStore((state) => state.profileComplete);
  const [show, setShow] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [reload, setReload] = useState();
  const [search, setSearch] = useState("");
  const locale = useStore((state) => state.language);

  const handleShow = () => setShow(true);
  const handleShowAlert = () => setShowAlert(true);

  const handleCloseAlert = () => {
    setShowAlert(false);
    setShow(false);
    props.reload_father();
  };

  useEffect(() => {
    if (!userId && profileComplete === false) {
      navigate("/", { replace: true });
    }

    //Interesses do User----------------
    let userInterests = new Array();
    getUserInterests(token, userId, props.page_userId, navigate).then(
      (response) => {
        const interests = response.map((obj) => obj.interest);
        setInterestsList_array(interests);
        userInterests = interests;

        //All Interesses----------------
        getallInterests(token, userId, navigate).then((response) => {
          const interests = response.map((obj) => obj.interest);

          //unificar a lsita de sugestões
          const filteredInterests = interests.filter((interest) => {
            return !userInterests.includes(interest);
          });

          setAllInterests(filteredInterests);
        });
      }
    );

    if (parseInt(props.page_userId, 10) !== userId) {
      document.getElementById("btn_edit_interests").style.display = "none";
    }

    setReload(false);
  }, [reload]);

  const handleReload = () => {
    setReload(true);
  };

  function addNewInterest(interest) {
    console.log(interest);
    addUserInterests(token, userId, interest, navigate);

    const newList = [...interestsList_array, interest];
    setInterestsList_array(newList);
    removerElemento_AllInterests(interest);
    //setReload(true)
  }

  function remove_Interest(interest) {
    removeUserInterests(token, userId, interest, navigate);
    const newList = [...allInterests, interest];
    setAllInterests(newList);
    //atualizar a lista do Modal
    removerElemento(interest);
    //setReload(true)
  }

  // Criar uma nova lista com todos os elementos, exceto o removido
  const removerElemento = (interest) => {
    const novaLista = interestsList_array.filter((item) => item !== interest);
    setInterestsList_array(novaLista);
  };
  const removerElemento_AllInterests = (interest) => {
    const novaLista = allInterests.filter((item) => item !== interest);
    setAllInterests(novaLista);
  };

  const handleSearch = (event) => {
    setSearch(event.target.value);
  };
  const filteredInterests = allInterests.filter((int) => {
    const interest = `${int || ""}`.toLowerCase();

    return interest.includes(search.toLowerCase());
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
                  <FormattedMessage id="interests_title" />
                </td>
                <td
                  id="btn_edit_interests"
                  className="personalPageProficiencyTableIconCell"
                >
                  <Tooltip
                    title={<FormattedMessage id="interests_edit-tooltip" />}
                  >
                    <div onClick={handleShow}>
                      <MdOutlineEdit />
                    </div>
                  </Tooltip>
                </td>
              </tr>
              <tr>
                <td colSpan={2}>
                  {interestsList_array.map((interest) => (
                    <InfoBalloon info={interest} />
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
            // onHide={handleClose}
          >
            <div className="editSkillModalTableTitle">
              <FormattedMessage id="interests_manage-skills" />
            </div>
            <div className="mySkillsDiv">
              <div className="editSkillModalLabel">
                <FormattedMessage id="interests_my-interests" />
              </div>
              <div className="mySkillsTableDiv">
                <table className="mySkillsTable">
                  <tbody>
                    {interestsList_array.map((interest) => (
                      <MyInterestsRow
                        title={interest}
                        onClick={() => remove_Interest(interest)}
                      />
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="addNewSkillDiv">
              <div className="editSkillModalLabel">
                <FormattedMessage id="interests_add-interest" />
              </div>
              <div className="editSkillSelectCategoryDiv"></div>

              <div className="editSkillSuggestedTableDiv">
                <table className="editSkillModalSuggestedTable">
                  <tbody>
                    <tr>
                      <th colSpan={2}>
                        <FormattedMessage id="interests_suggested" />
                      </th>
                    </tr>
                    {filteredInterests.map((interest) => (
                      <SuggestedInterestsRow
                        title={interest}
                        onClick={() => addNewInterest(interest)}
                      />
                    ))}
                  </tbody>
                </table>
              </div>
              <div onChange={handleSearch}>
                <AddInterestFormv2
                  label={<FormattedMessage id="interests_enter-new" />}
                  placeholder="Add new interest..."
                  onInterstAdded={handleReload}
                />
              </div>
              {/* <AddInterestForm placeholder="Enter new interest" onInterstAdded={handleReload} /> */}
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

export default InterestsBox;
