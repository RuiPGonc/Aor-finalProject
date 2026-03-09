import React from "react";
import { BsCheckLg } from "react-icons/bs";
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../../translations/index";
import { useStore } from "../../../stores/UserStore";

function EmptyPrerequisite(){
  const locale = useStore((state) => state.language);

    return(
      <IntlProvider locale={locale} messages={languages[locale]}>
        <table className="showTaskOptionsTable">
        <tbody>
          <tr>
            <td className="showTaskOptionsNameCell" style={{ pointerEvents:"none" }}>
            <FormattedMessage id="gen_none" />
            </td>
            <td className="showTaskOptionsIconCell">
            </td>
          </tr>
        </tbody>
      </table>
      </IntlProvider>
    )
}

export default EmptyPrerequisite;