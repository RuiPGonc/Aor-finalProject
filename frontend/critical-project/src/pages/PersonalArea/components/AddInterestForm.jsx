import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../../../stores/UserStore";

import { Tooltip } from "@mui/material";
import { AiOutlinePlus } from "react-icons/ai";
import { addUserInterests } from "../actions/addInterest";
import { addNewKeyWord } from "../../ProjectPage/actions/applyProject";
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../../translations/index";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function AddInterestForm({ onInterstAdded, placeholder, projectId }) {
  const [inputs, setInputs] = useState({});
  const token = useStore((state) => state.token);
  const userId = useStore((state) => state.userId);
  const navigate = useNavigate();
  const locale = useStore((state) => state.language);

  const handleChange = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setInputs((values) => ({ ...values, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (projectId != 0) {
      addNewKeyWord(
        token,
        userId,
        projectId,
        true,
        inputs.newInterest,
        navigate
      );
      onInterstAdded(inputs.newInterest);
      setInputs("");
    } else {
      addUserInterests(token, userId, inputs.newInterest, navigate);
      setInputs("");
      onInterstAdded();
    }
  };

  return (
    <IntlProvider locale={locale} messages={languages[locale]}>
          <ToastContainer />

      <form>
        <div className="addNewSkillFormDiv">
          <table className="editSkillModalSuggestedTable">
            <tbody>
              <tr>
                <th colSpan={2}><FormattedMessage id="create_project_modal-new-keyword" /></th>
              </tr>
              <tr className="editSkillModalSuggestedTableRow">
                <td className="editSkillModalSuggestedNameCell">
                  <input
                    className="editSkillsModalNewSkillInnerInput"
                    type="text"
                    placeholder={placeholder}
                    name="newInterest"
                    value={inputs.newInterest || ""}
                    onChange={handleChange}
                  />
                </td>
                <td className="editSkillModalInputIconCell">
                  {" "}
                  <Tooltip title="add new keyword">
                    <div className="editSkillsModalSuggestedIcon">
                      <AiOutlinePlus onClick={handleSubmit} />
                    </div>
                  </Tooltip>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </form>
    </IntlProvider>
  );
}

export default AddInterestForm;
