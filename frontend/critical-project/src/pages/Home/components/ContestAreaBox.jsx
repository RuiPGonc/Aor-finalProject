import React from "react";
import { Navigate, useNavigate } from "react-router-dom";
import CMIcon from "../../../assets/contestManagementIcon.png";
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../../translations/index";
import { useStore } from "../../../stores/UserStore";

function ContestAreaBox() {
  const navigate = useNavigate();
  const locale = useStore((state) => state.language);

  function splitBox() {
    document.getElementById("contestAreaSectionBox").style.display = "none";
    document.getElementById("contestAreaTopSplitSectionBox").style.display =
      "block";
    document.getElementById("contestAreaBottomSplitSectionBox").style.display =
      "block";
  }

  function joinBox() {
    document.getElementById("contestAreaSectionBox").style.display = "block";
    document.getElementById("contestAreaTopSplitSectionBox").style.display =
      "none";
    document.getElementById("contestAreaBottomSplitSectionBox").style.display =
      "none";
  }

  function goToFindContest() {
    navigate("/find-contest", { replace: true });
  }

  function goToCreateContest() {
    navigate("/create-contest", { replace: true });
  }

  return (
    <IntlProvider locale={locale} messages={languages[locale]}>
      <div className="centeredHome">
        <div
          className="actionDiv"
          onMouseEnter={splitBox}
          onMouseLeave={joinBox}
        >
          <div
            id="contestAreaSectionBox"
            className="sectionBox"
            onClick={splitBox}
          >
            <h1>
              <FormattedMessage id="home_contest-area-main-box" />
            </h1>
            <img src={CMIcon} alt="ProjectAreaIcon" />
          </div>
          <div
            id="contestAreaTopSplitSectionBox"
            className="splitSectionBox"
            onClick={goToFindContest}
          >
            <h1>
              <FormattedMessage id="home_find" /> <br />{" "}
              <FormattedMessage id="home_contest" />
            </h1>
          </div>
          <div
            id="contestAreaBottomSplitSectionBox"
            className="splitSectionBox"
            onClick={goToCreateContest}
          >
            <h1>
              <FormattedMessage id="home_create" /> <br />{" "}
              <FormattedMessage id="home_contest" />
            </h1>
          </div>
        </div>
      </div>
    </IntlProvider>
  );
}

export default ContestAreaBox;
