import React from "react";
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../../translations/index";
import { useStore } from "../../../stores/UserStore";

function ShowDescriptionBox({ info }) {
  const locale = useStore((state) => state.language);

  return (
    <IntlProvider locale={locale} messages={languages[locale]}>
      <div>
        <div className="personalPageProficiencyBox">
          <table className="personalPageProficiencyTable">
            <tbody>
              <tr>
                <td className="personalPageProficiencyTableTitleCell">
                  <FormattedMessage id="project_description-title" />
                </td>
                <td className="personalPageProficiencyTableIconCell"></td>
              </tr>
              <tr>
                <td colSpan={2} className="projectDescriptionCell">
                  <p>{info}</p>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </IntlProvider>
  );
}

export default ShowDescriptionBox;
