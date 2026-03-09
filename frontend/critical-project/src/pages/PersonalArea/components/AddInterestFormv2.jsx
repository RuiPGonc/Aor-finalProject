import React, { useState, useEffect} from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../../../stores/UserStore";

import { Tooltip } from "@mui/material";
import { AiOutlinePlus } from "react-icons/ai";
import { addUserInterests } from "../actions/addInterest";
import {addNewKeyWord} from "../../ProjectPage/actions/applyProject"
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../../translations/index";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function AddInterestFormv2({onInterstAdded, placeholder,projectId, label}) {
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
if(projectId!=0 && typeof projectId!=="undefined" ){
  addNewKeyWord(token,userId,projectId,false,inputs.newInterest,navigate);
  onInterstAdded(inputs.newInterest);
  setInputs("");
}else{   
   addUserInterests(token,userId,inputs.newInterest,navigate)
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
              <th colSpan={2}>{label}</th>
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
              <td
                className="editSkillModalSuggestedIconCell"
                onClick={handleSubmit}
              >
                {" "}
                <Tooltip title="add new interest">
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
    </IntlProvider>
  );
}

export default AddInterestFormv2;
