import React from "react";
import { Navigate, useNavigate } from "react-router-dom";
import PMIcon from "../../../assets/projectManagementIcon.png";
import PMIconGrey from "../../../assets/projectManagementIconGrey.png";
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../../translations/index";
import { useStore } from "../../../stores/UserStore";

function ProjectAreaBoxUndivised() {
  const navigate = useNavigate();
  const locale = useStore((state) => state.language);

  function activateBox() {
    document.getElementById("projectAreaSectionBox").style.display = "none";
    document.getElementById("projectAreaSectionBoxAlt").style.display = "block";
  }

  function deactivateBox() {
    document.getElementById("projectAreaSectionBox").style.display = "block";
    document.getElementById("projectAreaSectionBoxAlt").style.display = "none";
  }

  function goToFindProject() {
    navigate("/find-project", { replace: true });
  }

  return (
    <IntlProvider locale={locale} messages={languages[locale]}>
      <div className="centeredHome">
        <div
          className="actionDiv"
          onMouseEnter={activateBox}
          onMouseLeave={deactivateBox}
        >
          <div id="projectAreaSectionBox" className="sectionBox">
            <h1><FormattedMessage id="home_project-area-main-box" /></h1>
            <img src={PMIcon} alt="ProjectAreaIcon" />
          </div>

          <div
            id="projectAreaSectionBoxAlt"
            className="sectionBoxAlt"
            onClick={goToFindProject}
          >
            <h1>
            <FormattedMessage id="home_find" /> <br /> <FormattedMessage id="home_project" />
            </h1>
            <img src={PMIconGrey} alt="ProjectAreaIcon" />
          </div>
        </div>
      </div>
    </IntlProvider>
  );
}

export default ProjectAreaBoxUndivised;
