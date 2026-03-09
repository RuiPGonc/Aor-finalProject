import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../../../stores/UserStore";

import { Tooltip } from "@mui/material";
import { AiOutlinePlus } from "react-icons/ai";
import { addSkill } from "../actions/Skills";
import { addProjSkill } from "../../ProjectPage/actions/applyProject";
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../../translations/index";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";




function AddSkillForm({ category, onSkillAdded, projectId }) {
  const [inputs, setInputs] = useState({});
  const [reload, setReload] = useState();
  const token = useStore((state) => state.token);
  const userId = useStore((state) => state.userId);
  const navigate = useNavigate();
  const locale = useStore((state) => state.language);

  useEffect(() => {
    let teste = document.getElementById(
      "ditSkillsModalNewSkillInnerInput"
    ).value;
    console.log("$$$$$$$$$");
    console.log(teste);

    setReload(false);
  }, [reload]);

  const handleChange = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setInputs((values) => ({ ...values, [name]: value }));
  };

  const addNewSkill_ = () => {
    if (typeof category === "undefined") {
      toast.warning("You must select one category before creating a new skill.", {
        position: toast.POSITION.TOP_LEFT,
        className: "toast-message",
        hideProgressBar: true,
        autoClose: 3000,
      });
    } else {
      const newSkill = {
        skillName: inputs.newSkill,
        categoryname: category,
      };

      if (projectId !== 0 && typeof projectId !== "undefined") {
        addProjSkill(token, userId, projectId, newSkill, navigate);
      } else {
        addSkill(token, userId, newSkill, navigate);
      }
      setInputs("");

      let teste = document.getElementById(
        "ditSkillsModalNewSkillInnerInput"
      ).value;
      console.log("???????????");
      console.log(teste);

      setReload(true);
      onSkillAdded(newSkill);
    }
  };

  return (
    <form>
      <ToastContainer />
      <div className="addNewSkillFormDiv">
        <table className="editSkillModalSuggestedTable">
          <tbody>
            <tr>
              <th colSpan={2}>
                <FormattedMessage id="skills_enter-new" />
              </th>
            </tr>
            <tr className="editSkillModalSuggestedTableRow">
              <td className="editSkillModalSuggestedNameCell">
                <input
                  id="ditSkillsModalNewSkillInnerInput"
                  className="editSkillsModalNewSkillInnerInput"
                  type="text"
                  placeholder="Add new skill..."
                  name="newSkill"
                  value={inputs.newSkill || ""}
                  onChange={handleChange}
                />
              </td>
              <td
                className="editSkillModalSuggestedIconCell"
                onClick={addNewSkill_}
              >
                {" "}
                <Tooltip
                  title={<FormattedMessage id="skills_enter-new-tooltip" />}
                >
                  <div className="editSkillsModalSuggestedIcon">
                    <AiOutlinePlus />
                  </div>
                </Tooltip>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </form>
  );
}

export default AddSkillForm;
