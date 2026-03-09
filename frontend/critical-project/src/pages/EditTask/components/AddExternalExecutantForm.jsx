import React, { useState } from "react";
import { Tooltip } from "@mui/material";
import { AiOutlinePlus } from "react-icons/ai";
import { addExternalExecutant } from "../actions/addExternalExecutant";
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../../translations/index";
import { useStore } from "../../../stores/UserStore";

function AddExternalExecutantForm(props) {
  const locale = useStore((state) => state.language);
  const [inputs, setInputs] = useState({});
  const handleChange = (event) => {
    //  const name = event.target.name;
    const value = event.target.value;
    setInputs((values) => ({ ...values, value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const enity = {
      firstname: inputs.value,
      lastName: "- External Entity",
    };

    props.onClick(enity);
    setInputs("");
  };

  return (
    <IntlProvider locale={locale} messages={languages[locale]}>
      <form>
        <div className="addNewSkillFormDiv">
          <table className="editSkillModalSuggestedTable">
            <tbody>
              <tr>
                <th colSpan={2}><FormattedMessage id="task_add-external-executant" /></th>
              </tr>
              <tr className="editSkillModalSuggestedTableRow">
                <td className="editSkillModalSuggestedNameCell">
                  <input
                    className="editSkillsModalNewSkillInnerInput"
                    type="text"
                    placeholder="Add new external executant"
                    name="firstname"
                    onChange={handleChange}
                    value={inputs ? inputs.value : ""}
                  />
                </td>
                <td className="editSkillModalSuggestedIconCell">
                  {" "}
                  <Tooltip title="add external executant">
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

export default AddExternalExecutantForm;
