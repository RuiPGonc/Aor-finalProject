import React from "react";
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../../translations/index";
import { useStore } from "../../../stores/UserStore";

function ContestDescriptionBox({ description }) {
  const locale = useStore((state) => state.language);

  return (
    <IntlProvider locale={locale} messages={languages[locale]}>
      <div>
        <div className="personalPageProficiencyBox">
          <table className="personalPageProficiencyTable">
            <tbody>
              <tr>
                <td className="personalPageProficiencyTableTitleCell">
                  <FormattedMessage id="create_project-description" />
                </td>
                <td className="personalPageProficiencyTableIconCell"></td>
              </tr>
              <tr className="contestDescriptionRow">
                <td colSpan={2} className="projectDescriptionCell">
                  <p>{description}</p>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </IntlProvider>
  );
}

export default ContestDescriptionBox;
