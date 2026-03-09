import React from "react";
import { AiOutlineMinus } from "react-icons/ai";
import Tooltip from "@mui/material/Tooltip";
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../../translations/index";
import { useStore } from "../../../stores/UserStore";

function MySkillsRow(props) {
  const locale = useStore((state) => state.language);
  const clickRemoveSkill=()=>{
    props.onClick();
  }

  return (
    <IntlProvider locale={locale} messages={languages[locale]}>
    <tr className="mySkillsTableRow">
      <td className="mySkillsNameCell">{props.title}</td>
      <td className="mySkillsCategoryCell">{props.category}</td>
      <td className="mySkillsIconCell" onClick={clickRemoveSkill} >
        {" "}
        <Tooltip title={<FormattedMessage id="skills_remove" />}>
          <div className="mySkillsRemoveIcon">
            <AiOutlineMinus />
          </div>
        </Tooltip>
      </td>
    </tr>
    </IntlProvider>
  );
}

export default MySkillsRow;
