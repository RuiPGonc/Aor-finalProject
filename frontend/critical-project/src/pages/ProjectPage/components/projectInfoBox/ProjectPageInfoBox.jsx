import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useStore } from "../../../../stores/UserStore";

import Tooltip from "@mui/material/Tooltip";
import ProfileImage from "../../../../assets/profileImage.png";
import JoinUs from "../../../../assets/joinUs.png";
import TeamMember from "./TeamMember";
import UnknownTeamMember from "./UnknownTeamMember";
import { FaTrophy } from "react-icons/fa";
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../../../translations/index";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function ProjectPageInfoBox(props) {
  const navigate = useNavigate();
  const locale = useStore((state) => state.language);

  function goToContestPage() {
    navigate(`/contest-page/${props.contestWinner.contestId}`, {
      replace: true,
    });
    console.log("Go to contest page!");
  }

  function showTrophyIcon(winner) {
    if (winner) {
      return (
        <Tooltip title={`winner - Contest: ${props.contestWinner.title}`}>
          <div onClick={goToContestPage}>
            <FaTrophy />
          </div>
        </Tooltip>
      );
    }
  }
  
function showEmptyPlaces(){   
  if(props.projectState!=="Cancelled" && props.projectState!=="Finished" && props.projectState!=="Refused for Contest" ){             
    return(
      <>
                    {Array.from({ length: props.emptyMembers }).map(() => (
                    <UnknownTeamMember
                      photo={JoinUs}
                      projectId={props.projectId}
                    />
                  ))}
  </>)
  }
}
  return (
    <IntlProvider locale={locale} messages={languages[locale]}>
      <ToastContainer />
      <div className="projectPageProjectInfoBox">
        <table className="projectInfoBoxTitleTable">
          <tbody>
            <tr>
              <td className="projectInfoBoxTitleTableTitleCell">
                <h1 className="projectInfoBoxTitle">{props.projectTitle}</h1>
              </td>
              <td className="projectInfoBoxTitleTableIconCell">
                {showTrophyIcon(props.winner)}
              </td>
            </tr>
          </tbody>
        </table>
        <h4 className="projectInfoBoxLab">{props.lab}</h4>
        <input
          className="projectInfoInputStateFullWidth"
          value={props.projectState}
          disabled
        />

        <div className="newProjectMembersContainer">
          <table className="newProjectMembersTable">
            <tbody>
              <tr>
                <td className="newProjectMembersTableLabelCell"><FormattedMessage id="gen_team" /></td>
              </tr>
              <tr className="projectInfoTeamMembersRow">
                <td className="newProjectMembersTableTeamCellTall">
                  {props.members.map((user) => (
                    <TeamMember
                      photo={user.photoUrl}
                      firstName={user.firstname}
                      lastName={user.lastName}
                      role={user.manager ? "Manager" : "Member"}
                      user_id={user.userId}
                    />
                  ))}
                  {showEmptyPlaces()}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </IntlProvider>
  );
}

export default ProjectPageInfoBox;
