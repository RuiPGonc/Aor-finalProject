import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../../../stores/UserStore";
import ProjectsListRow from "../../PersonalArea/components/ProjectsListRow";
import ContestListRow from "../../PersonalArea/components/ContestsListRow";
import Form from "react-bootstrap/Form";
import { getAllContests } from "./../../FindContest/actions/actions";
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../../translations/index";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function FindContestList(props) {
  const navigate = useNavigate();
  const userId = useStore((state) => state.userId);
  const token = useStore((state) => state.token);
  const profileComplete = useStore((state) => state.profileComplete);
  const [allContest, setAllcontests] = useState([]);
  const [sortOption, setSortOption] = useState("");
  const locale = useStore((state) => state.language);
  const contestManager = useStore((state) => state.contestManager);


  //----------------------------------------
  function addSeeContest(contestId) {
    console.log("go to contest page with id: " + contestId);
    navigate(`/contest-page/${contestId}/${false}`, { replace: true });
  }

  const handleSortChange = (event) => {
    const selectedOption = event.target.value;
    setSortOption(selectedOption);
  };
  //----------------------------------------

  function sortContests(contests) {
    switch (sortOption) {
      case "1": // Title (A-Z)
        return contests.sort((a, b) => a.title.localeCompare(b.title));
      case "2": // Title (Z-A)
        return contests.sort((a, b) => b.title.localeCompare(a.title));
      case "3": // State
        return contests.sort((a, b) => a.state.localeCompare(b.state));
      case "4": // Starting Date (newest first)
        return contests.sort(
          (a, b) => new Date(a.openTimeContest) - new Date(b.openTimeContest)
        );
      case "5": // Starting Date (oldest first)
        return contests.sort(
          (a, b) => new Date(b.openTimeContest) - new Date(a.openTimeContest)
        );
      case "6": // Ending Date (newest first)
        return contests.sort(
          (a, b) => new Date(a.closeTimeContest) - new Date(b.closeTimeContest)
        );
      case "7": // Ending Date (oldest first)
        return contests.sort(
          (a, b) => new Date(b.closeTimeContest) - new Date(a.closeTimeContest)
        );
      default:
        return contests;
    }
  }

  return (
    <IntlProvider locale={locale} messages={languages[locale]}>
          <ToastContainer />

      <div className="personalPageProjectListBox">
        <table className="personalPageProjectsList">
          <tbody>
            <tr>
              <td colSpan={2} className="personalPageProjectsListTitleCell">
                <FormattedMessage id="contests_title" />
              </td>
              <td colSpan={4} className="personalPageProjectsListSelectCell">
                <Form.Select
                  className="personalPageProjectsListSort"
                  onChange={(e) => setSortOption(e.target.value)}
                >
                  <option><FormattedMessage id="projects_sort" /></option>
                  <option value="1"><FormattedMessage id="filters_title-az" /></option>
                  <option value="2"><FormattedMessage id="filters_title-za" /></option>
                  <option value="3"><FormattedMessage id="gen_state" /></option>
                  <option value="4"><FormattedMessage id="filters_starting-date-newest" /></option>
                  <option value="5"><FormattedMessage id="filters_starting-date-oldest" /></option>
                  <option value="6"><FormattedMessage id="filters_ending-date-newest" /></option>
                  <option value="7"><FormattedMessage id="filters_ending-date-oldest" /></option>
                </Form.Select>
              </td>
            </tr>
            {props.allContest
  ? sortContests(props.allContest).map((contest) => {
      if (contestManager) {
          return (
            <ContestListRow
              title={contest.title}
              startingDate={contest.openTimeContest}
              endingDate={contest.closeTimeContest}
              state={contest.state}
              onClick={() => addSeeContest(contest.contestId)}
            />
          );
      } else {
        if (contest.state !== 'Planning') {
          return (
            <ContestListRow
              title={contest.title}
              startingDate={contest.openTimeContest}
              endingDate={contest.closeTimeContest}
              state={contest.state}
              onClick={() => addSeeContest(contest.contestId)}
            />
          );
        }
      }
      return null; // retornar null para os casos em que o elemento não deve ser listado
    })
  : ""}
          </tbody>
        </table>
      </div>
    </IntlProvider>
  );
}

export default FindContestList;
