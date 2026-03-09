import React from "react";
import InfoBalloon from "../../PersonalArea/components/InfoBalloon";
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../../translations/index";
import { useStore } from "../../../stores/UserStore";

function ShowSkillsBox({ info }) {
  const locale = useStore((state) => state.language);

  return (
    <IntlProvider locale={locale} messages={languages[locale]}>
    <div>
      <div className="personalPageProficiencyBox">
        <table className="personalPageProficiencyTable">
          <tbody>
            <tr>
              <td className="personalPageProficiencyTableTitleCell">
                <FormattedMessage id="skill_necessary-title" />
              </td>
              <td className="personalPageProficiencyTableIconCell"></td>
            </tr>
            <tr>
              <td colSpan={2}>
                {info ? info.map((skill) => <InfoBalloon info={skill} />) : ""}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
    </IntlProvider>
  );
}

export default ShowSkillsBox;
