import React, {useContext} from "react";
import { useStore } from "../../../stores/UserStore";
import { Navigate, useNavigate } from "react-router-dom";
import PAIconRed from "../../../assets/personalAreaIcon.png";
import PAIconGrey from "../../../assets/personalAreaIconGrey.png";
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../../translations/index";

function PersonalAreaBox({ userId }) {
  const navigate = useNavigate();
  const locale = useStore((state) => state.language);

  function goToPersonalPage() {
    navigate(`/personal-page/${userId}`, { replace: true });
  }

  function activateBox() {
    document.getElementById("personalAreaSectionBox").style.backgroundColor =
      "#730217";
    document.getElementById("personalAreaSectionBox").style.border =
      "#730217 solid 5px";
    document.getElementById("personalAreaSectionBoxText").style.color =
      "#D9D9D9";
    document.getElementById("PAIconRed").style.display = "none";
    document.getElementById("PAIconGrey").style.display = "block";
  }

  function deactivateBox() {
    document.getElementById("personalAreaSectionBox").style.backgroundColor =
      "#D9D9D9";
    document.getElementById("personalAreaSectionBox").style.border =
      "#D9D9D9 solid 5px";
    document.getElementById("personalAreaSectionBoxText").style.color =
      "#730217";
    document.getElementById("PAIconRed").style.display = "block";
    document.getElementById("PAIconGrey").style.display = "none";
  }

  return (
    <IntlProvider locale={locale} messages={languages[locale]}>
      <div className="centeredHome">
        <div
          className="actionDiv"
          onMouseEnter={activateBox}
          onMouseLeave={deactivateBox}
          onClick={goToPersonalPage}
        >
          <div className="sectionBox" id="personalAreaSectionBox">
            <h1 id="personalAreaSectionBoxText">
              <FormattedMessage id="home_personal-area-box-1" /> <br />{" "}
              <FormattedMessage id="home_personal-area-box-2" />
            </h1>
            <img id="PAIconRed" src={PAIconRed} alt="PersonalAreaIcon" />
            <img
              id="PAIconGrey"
              src={PAIconGrey}
              alt="PersonalAreaIcon"
              style={{ display: "none" }}
            />
          </div>
        </div>
      </div>
    </IntlProvider>
  );
}

export default PersonalAreaBox;
