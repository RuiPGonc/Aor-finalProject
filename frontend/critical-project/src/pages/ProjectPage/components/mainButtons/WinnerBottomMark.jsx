import React from "react";
import { FaTrophy } from "react-icons/fa";
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../../../translations/index";
import { useStore } from "../../../../stores/UserStore";

function WinnerBottomMark() {
  const locale = useStore((state) => state.language);

  return (
    <IntlProvider locale={locale} messages={languages[locale]}>
    <div className="winnerBottomMarkDiv">
      <table className="winnerBottomMarkTable">
        <tbody>
          <tr>
            <td><FormattedMessage id="gen_winner" /> <FaTrophy /></td>
          </tr>
        </tbody>
      </table>
    </div>
    </IntlProvider>
  );
}

export default WinnerBottomMark;
