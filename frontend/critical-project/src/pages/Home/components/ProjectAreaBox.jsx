import React from "react";
import { Navigate, useNavigate } from "react-router-dom";
import PMIcon from "../../../assets/projectManagementIcon.png";
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../../translations/index";
import { useStore } from "../../../stores/UserStore";

function ProjectAreaBox() {
  const navigate = useNavigate();
  const locale = useStore((state) => state.language);

  function splitBox() {
    document.getElementById("projectAreaSectionBox").style.display = "none";
    document.getElementById("projectAreaTopSplitSectionBox").style.display =
      "block";
    document.getElementById("projectAreaBottomSplitSectionBox").style.display =
      "block";
  }

  function joinBox() {
    document.getElementById("projectAreaSectionBox").style.display = "block";
    document.getElementById("projectAreaTopSplitSectionBox").style.display =
      "none";
    document.getElementById("projectAreaBottomSplitSectionBox").style.display =
      "none";
  }

  function goToFindProject() {
    navigate("/find-project", { replace: true });
  }

  function goToCreateProject() {
    navigate("/create-project", { replace: true });
  }

  return (
    <IntlProvider locale={locale} messages={languages[locale]}>
      <div className="centeredHome">
        <div
          className="actionDiv"
          onMouseEnter={splitBox}
          onMouseLeave={joinBox}
        >
          <div id="projectAreaSectionBox" className="sectionBox">
            <h1>
              <FormattedMessage id="home_project-area-main-box" />
            </h1>
            <img src={PMIcon} alt="ProjectAreaIcon" />
          </div>
          <div>
            <div
              id="projectAreaTopSplitSectionBox"
              className="splitSectionBox"
              onClick={goToFindProject}
            >
              <h1>
                <FormattedMessage id="home_find" /> <br />{" "}
                <FormattedMessage id="home_project" />
              </h1>
            </div>
            <div
              id="projectAreaBottomSplitSectionBox"
              className="splitSectionBox"
              onClick={goToCreateProject}
            >
              <h1>
                <FormattedMessage id="home_create" /> <br />{" "}
                <FormattedMessage id="home_project" />
              </h1>
            </div>
          </div>
        </div>
      </div>
    </IntlProvider>
  );
}

export default ProjectAreaBox;
