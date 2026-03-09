import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../../stores/UserStore";

import "./FindContest.css";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import ContestTitleFilterAccordion from "./components/ContestTitleFilterAccordion";
import ContestStateFilterAccordion from "./components/ContestStateFilterAccordion";
import StartingDateFilterAccordion from "./components/StartingDateFilterAccordion";
import EndingDateFilterAccordion from "./components/EndingDateFilterAccordion";
import FindContestList from "../FindProject/components/FindContestsList";
import { getAllContests } from "./../FindContest/actions/actions";
import { MdSouth } from "react-icons/md";
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../translations/index";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function FindContest() {
  const navigate = useNavigate();
  const userId = useStore((state) => state.userId);
  const token = useStore((state) => state.token);
  const profileComplete = useStore((state) => state.profileComplete);
  const [allContest, setAllcontests] = useState([]);
  const [sortOption, setSortOption] = useState("");
  const [search, setSearch] = useState("");
  const [states, setStates] = useState([]);
  const [startDates, setStartDates] = useState([]);
  const [endDates, setEndDates] = useState([]);
  const locale = useStore((state) => state.language);

  useEffect(() => {
    if (!userId && profileComplete === false) {
      navigate("/", { replace: true });
    }
    getAllContests(token, userId, navigate).then((response) => {
      const convertedContests = response.map((contest) => {
        const convertedDate = new Date(contest.date);
        return { ...contest, date: convertedDate };
      });
      setAllcontests(convertedContests);
      console.log(convertedContests);
    });
  }, []);

  const handleStateSearch = (state) => {
    if (!states.includes(state)) {
      setStates((prevStates) => [...prevStates, state]);
    }
    console.log(state);
    console.log(states);
  };
  const handleRemoveStateSearch = (state) => {
    setStates((prevStates) =>
      prevStates.filter((prevState) => prevState !== state)
    );
    console.log(state);
    console.log(states);
  };

  const handleStartDate = (dates) => {
    console.log(dates === null);
    if (dates === null) {
      const timeLine = ["1900-01-01", "2050-12-31"];
      setStartDates(timeLine);
    } else {
      if (dates[1].date === "1970-01-01") {
        const start = [dates[0].date];
        console.log(start);
        setStartDates(start);
      } else {
        const start = dates.map((d) => d.date);
        console.log(start);
        setStartDates(start);
      }
    }
  };

  const handleEndDates = (dates) => {
    console.log(dates === null);
    if (dates === null) {
      const timeLine = ["1900-01-01", "2050-12-31"];
      setEndDates(timeLine);
    } else {
      if (dates[1].date === "1970-01-01") {
        const end = [dates[0].date];
        console.log(end);
        setEndDates(end);
      } else {
        const end = dates.map((d) => d.date);
        console.log(end);
        setEndDates(end);
      }
    }
  };

  const filteredContests = allContest.filter((contest) => {
    const contestTitle = `${contest.title || ""}`.toLowerCase();
    const contestState = contest.state.toLowerCase();
    const searchState = states.map((state) => state.toLowerCase());

    let searchDates;
    console.log(startDates.length === 0);
    if (startDates.length === 0) {
      const timeLine = ["1900-01-01", "2050-12-31"];
      searchDates = timeLine.map((date) => new Date(date).getTime());
    } else {
      searchDates = startDates.map((date) => new Date(date).getTime());
      console.log(searchDates);
    }

    let searchEND_Dates;
    if (endDates.length === 0) {
      const timeLine = ["1900-01-01", "2050-12-31"];
      searchEND_Dates = timeLine.map((date) => new Date(date).getTime());
    } else {
      searchEND_Dates = endDates.map((date) => new Date(date).getTime());
    }

    //------------Match
    const isTitleMatch = contestTitle.includes(search.toLowerCase());
    const isStateMatch =
      searchState.length === 0 || searchState.includes(contestState);
    //------------Start Date
    let isStartDate;
    if (searchDates.length === 1) {
      isStartDate = searchDates.some((date) => {
        const contest_Date_withoutHours = contest.openTimeContest.split(" ")[0];
        const contestStartDate = new Date(contest_Date_withoutHours).getTime();

        return contestStartDate === date;
      });
    } else {
      isStartDate = searchDates.some((date) => {
        const contestStartDate = new Date(contest.openTimeContest).getTime();
        return (
          contestStartDate >= searchDates[0] &&
          contestStartDate <= searchDates[1]
        );
      });
    }
    //------------End Date

    let isEndtDate;
    if (searchEND_Dates.length === 1) {
      isEndtDate = searchEND_Dates.some((date) => {
        const contest_Date_withoutHours =
          contest.closeTimeContest.split(" ")[0];
        const contestENDDate = new Date(contest_Date_withoutHours).getTime();

        return contestENDDate === date;
      });
    } else {
      isEndtDate = searchEND_Dates.some((date) => {
        const contestENDDate = new Date(contest.closeTimeContest).getTime();
        return (
          contestENDDate >= searchEND_Dates[0] &&
          contestENDDate <= searchEND_Dates[1]
        );
      });
    }

    //------------junção das procuras

    return isTitleMatch && isStateMatch && isStartDate && isEndtDate;
  });

  return (
    <IntlProvider locale={locale} messages={languages[locale]}>
          <ToastContainer />

      <div id="findContestGeneralContainer">
        <Header pageName={<FormattedMessage id="page_name-find-contest" />} />
        <main id="findContestMain">
          <section className="findProjectLeftContainer">
            <div className="findProjectFiltersBox">
              <h1><FormattedMessage id="filters_filter-title" /></h1>
              <ContestTitleFilterAccordion
                newSearch={(new_search) => setSearch(new_search)}
              />
              <ContestStateFilterAccordion
                addStateSearch={(state) => handleStateSearch(state)}
                removeStateSearch={(state) => handleRemoveStateSearch(state)}
              />
              <StartingDateFilterAccordion
                startingDates={(dates) => handleStartDate(dates)}
              />
              <EndingDateFilterAccordion
                endDates={(dates) => handleEndDates(dates)}
              />
            </div>
          </section>
          <section className="findProjectRightContainer">
            <FindContestList allContest={filteredContests} />
          </section>
        </main>
        <Footer />
      </div>
    </IntlProvider>
  );
}
export default FindContest;
