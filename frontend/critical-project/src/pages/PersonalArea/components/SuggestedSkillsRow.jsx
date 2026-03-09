import React from "react";
import { AiOutlinePlus } from "react-icons/ai";
import Tooltip from "@mui/material/Tooltip";
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../../translations/index";
import { useStore } from "../../../stores/UserStore";

function SuggestedSkillsRow(props) {
  const locale = useStore((state) => state.language);
  const clickAddSkill = () => {
    props.onClick();
  };

  return (
    <IntlProvider locale={locale} messages={languages[locale]}>
      <tr className="editSkillModalSuggestedTableRow">
        <td className="editSkillModalSuggestedNameCell">{props.title}</td>
        <td className="editSkillModalSuggestedIconCell" onClick={clickAddSkill}>
          {" "}
          <Tooltip
            title={<FormattedMessage id="skills_suggested-add" />}
          >
            <div className="editSkillsModalSuggestedIcon">
              <AiOutlinePlus />
            </div>
          </Tooltip>
        </td>
      </tr>
    </IntlProvider>
  );
}

export default SuggestedSkillsRow;
