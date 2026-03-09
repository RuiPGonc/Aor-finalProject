import React from "react";
import { Navigate, useNavigate } from "react-router-dom";
import CMIcon from "../../../assets/contestManagementIcon.png";
import CMIconGrey from "../../../assets/contestManagementIconGrey.png";
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../../translations/index";
import { useStore } from "../../../stores/UserStore";

function ContestAreaBoxUndivised() {
  const navigate = useNavigate();
  const locale = useStore((state) => state.language);

  function activateBox() {
    document.getElementById("contestAreaSectionBox").style.display = "none";
    document.getElementById("contestAreaSectionBoxAlt").style.display = "block";
  }

  function deactivateBox() {
    document.getElementById("contestAreaSectionBox").style.display = "block";
    document.getElementById("contestAreaSectionBoxAlt").style.display = "none";
  }

  function goToFindProject() {
    navigate("/find-contest", { replace: true });
  }

  return (
    <IntlProvider locale={locale} messages={languages[locale]}>
      <div className="centeredHome">
        <div
          className="actionDiv"
          onMouseEnter={activateBox}
          onMouseLeave={deactivateBox}
        >
          <div id="contestAreaSectionBox" className="sectionBox">
            <h1>
              <FormattedMessage id="home_contest-area-main-box" />
            </h1>
            <img src={CMIcon} alt="ProjectAreaIcon" />
          </div>

          <div
            id="contestAreaSectionBoxAlt"
            className="sectionBoxAlt"
            onClick={goToFindProject}
          >
            <h1>
              <FormattedMessage id="home_find" /> <br />{" "}
              <FormattedMessage id="home_contest" />
            </h1>
            <img src={CMIconGrey} alt="ProjectAreaIcon" />
          </div>
        </div>
      </div>
    </IntlProvider>
  );
}

export default ContestAreaBoxUndivised;
