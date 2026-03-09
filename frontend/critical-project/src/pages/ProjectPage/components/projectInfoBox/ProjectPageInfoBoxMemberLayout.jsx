import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../../../../stores/UserStore";

import ProfileImage from "../../../../assets/profileImage.png";
import EmptyMemberIcon from "../../../../assets/emptyIcon.jpg";
import TeamMember from "./TeamMember";
import EmptyTeamMember from "./EmptyTeamMember";
import { Tooltip } from "@mui/material";
import { FaTrophy } from "react-icons/fa";
import { getChatUsers } from "../../../Chatbox/actions/ChatBox_actions";
import {
  getProjectMembers,
  getProjectProposalMembers,
} from "../../actions/actions";
import { getContestWinners } from "../../../ContestPage/actions/actions";
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../../../translations/index";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function ProjectPageInfoBoxMemberLayout(props) {
  const navigate = useNavigate();
  const userId = useStore((state) => state.userId);
  const token = useStore((state) => state.token);
  const profileComplete = useStore((state) => state.profileComplete);

  const [show, setShow] = useState(false);
  const [inputs, setInputs] = useState({});
  const [efectiveMemeber, setEfectiveMember] = useState([]);
  const [proposalMember, setProposalMember] = useState([]);
  const [reload, setReload] = useState();
  const [allUsers_invite, setAllUsersinvite] = useState([]);
  const [stateProject, setState] = useState();
  const [winner, setWinner] = useState();
  const [contestWinner, setContestWinner] = useState();
  const locale = useStore((state) => state.language);

  function goToContestPage() {
    console.log("Go to contest page!");
    navigate(`/contest-page/${contestWinner.contestId}`, { replace: true });
  }

  useEffect(() => {
    showTrophyIcon(winner);
  }, [props.winner]);

  function showTrophyIcon(winner) {
    if (winner) {
      return (
        <Tooltip title={`winner - Contest: ${contestWinner.title}`}>
          <div onClick={goToContestPage}>
            <FaTrophy className="trophyIcon" />
          </div>
        </Tooltip>
      );
    }
  }

  useEffect(() => {
    if (!userId && profileComplete === false) {
      navigate("/", { replace: true });
    }
    console.log(props.projectState);

    getContestWinners(token, userId, navigate).then((response) => {
      const foundWinner = response.find((proj) => {
        return proj.projectWinner_id === Number(props.projectId);
      });

      if (typeof foundWinner === "undefined") {
        setWinner(false);
      } else {
        setWinner(true);
        setContestWinner(foundWinner);
      }
    });

    //membros integrantes do projeto
    getProjectMembers(token, userId, props.projectId, navigate).then(
      (response) => {
        setEfectiveMember(response);
      }
    );

    //membros candidatos a integrar o projeto
    getProjectProposalMembers(token, userId, props.projectId, navigate).then(
      (response) => {
        setProposalMember(response);
      }
    );
    //obter a lista de users limpa de users propostos e de membros do projeto
    getChatUsers(token, userId, navigate).then((response) => {
      //  console.log("*todos**")
      //console.log(response)
      const filterEfectiveMembers = response.filter((user) => {
        return !efectiveMemeber.some(
          (efectiveUser) => efectiveUser.userId === user.userId
        );
      });
      const filterProposalMembers = filterEfectiveMembers.filter((user) => {
        return !proposalMember.some(
          (proposalUser) => proposalUser.userId === user.userId
        );
      });
      setAllUsersinvite(filterProposalMembers);
      //console.log("*membross**")
      //console.log(efectiveMemeber)
      //console.log("*propostos**")
      //console.log(proposalMember)
      //console.log("*restantes**")
      //console.log(filterProposalMembers)
      console.log(props.projectState);
      switch (props.projectState) {
        case "1":
          setState("Planning");
          break;
        case "2":
          setState("Ready");
          break;
        case "3":
          setState("Proposed for Contest");
          break;
        case "4":
          setState("Aproved for Contest");
          break;
        case "5":
          setState("In Progress");
          break;
        case "6":
          setState("Finished");
          break;
        case "7":
          setState("Cancelled");
          break;
        case "11":
          setState("Refused for Contest");
          break;
        default:
          setState("loading");
          break;
      }
      console.log(stateProject);
    });
    setReload(false);
  }, [reload, stateProject]);

  return (
    <IntlProvider locale={locale} messages={languages[locale]}>
      <ToastContainer />
      <div>
        <div className="projectPageProjectInfoBoxML">
          <table className="projectInfoBoxTitleTableML">
            <tbody>
              <tr>
                <td className="projectInfoBoxTitleTableTitleCellML">
                  <h1 className="projectInfoBoxTitleML">
                    {props.projectTitle}
                  </h1>
                </td>
                <td className="projectInfoBoxTitleTableIconCellML">
                  {showTrophyIcon(winner)}
                </td>
              </tr>
            </tbody>
          </table>
          <h4 className="projectInfoBoxLab">{props.lab}</h4>
          <input
            className="projectInfoInputStateFullWidth"
            value={stateProject}
            disabled
          />
          <div className="newProjectMembersContainer">
            <table className="newProjectMembersTable">
              <tbody>
                <tr>
                  <td className="newProjectMembersTableLabelCell"><FormattedMessage id="gen_team" /></td>
                </tr>
                <tr>
                  <td className="newProjectMembersTableTeamCell">
                    {props.members.map((user) => (
                      <TeamMember
                        photo={user.photoUrl}
                        firstName={user.firstname}
                        lastName={user.lastName}
                        role={user.manager ? "Manager" : "Member"}
                        user_id={user.userId}
                      />
                    ))}
                    {Array.from({ length: props.emptyMembers }).map(() => (
                      <EmptyTeamMember photo={EmptyMemberIcon} />
                    ))}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </IntlProvider>
  );
}

export default ProjectPageInfoBoxMemberLayout;
