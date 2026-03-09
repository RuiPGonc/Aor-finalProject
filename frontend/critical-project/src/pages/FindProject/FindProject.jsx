import React, { useEffect, useState } from "react";
import { useAsyncError, useNavigate } from "react-router-dom";
import { useStore } from "../../stores/UserStore";

import "./FindProject.css";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import FindProjectsList from "./components/FindProjectsList";
import ProjectStateFilterAccordion from "./components/ProjectStateFilterAccordion";
import ProjectKeywordsFilterAccordion from "./components/ProjectKeywordsFilterAccordion";
import ProjectSkillsFilterAccordion from "./components/ProjectSkillsFilterAccordion";
import ProjectTitleFilterAccordion from "./components/ProjectTitleFilterAccordion";
import WinnerFilterAccordion from "./components/WinnerFilterAccordion";
import {
  getProjectList,
  getAllProjects,
} from "../PersonalArea/actions/Projects";
import { getContestWinners } from "../ContestPage/actions/actions";
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../translations/index";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function FindProject() {
  const navigate = useNavigate();
  const userId = useStore((state) => state.userId);
  const token = useStore((state) => state.token);
  const profileComplete = useStore((state) => state.profileComplete);

  const [projectList, setProjectLisst] = useState([]);
  const [contests, setContests] = useState([]);
  const [searchTitle, setTitleSearch] = useState("");
  const [states, setStates] = useState([]);
  const [keywords, setKeyWords] = useState([]);
  const [skills, setSkills] = useState([]);
  const [winner, setWinner] = useState();
  const locale = useStore((state) => state.language);

  useEffect(() => {
    if (!userId && profileComplete === false) {
      navigate("/", { replace: true });
    }
    getAllProjects(token, userId, navigate).then((response) => {
      console.log(response);

      const uniqueProjects = response.map((project) => {
        const {
          idProjeto,
          name,
          description,
          creationDate,
          state,
          winner,
          keyWords,
          skillsList,
          memberInfo,
          numMembers
        } = project;
        const formattedDate = creationDate.split("T")[0];

        return {
          idProjeto: idProjeto,
          name: name,
          description: description,
          creationDate: formattedDate,
          state: setState(state),
          winner: winner,
          keyWords: keyWords,
          skillsList: skillsList,
          memberInfo:memberInfo,
          numMembers:numMembers
        };
      });

      getContestWinners(token, userId, navigate).then((response) => {
        setContests(response);
      });

      setProjectLisst(Object.values(uniqueProjects));
      console.log(uniqueProjects);
    });
  }, []);

  function setState(state) {
    switch (state) {
      case "1":
        return "Planning";
      case "2":
        return "Ready";
      case "3":
        return "Proposed for Contest";
      case "4":
        return "Aproved for Contest";
      case "5":
        return "In Progress";
      case "6":
        return "Finished";
      case "7":
        return "Cancelled";
      case "11":
        return "Refused for Contest";
      default:
        return "loading";
    }
  }

  //------- handle State  ----------------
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
  //------- handle KeyWord  ---------------
  const handleKey_WordsSearch = (word) => {
    if (!keywords.includes(word)) {
      setKeyWords((prevWords) => [...prevWords, word]);
    }
    console.log(word);
    console.log(keywords);
  };
  const handleRemoveKey_WordsSearch = (word) => {
    setKeyWords((prevWords) =>
      prevWords.filter((prevWords) => prevWords !== word)
    );
    console.log(word);
    console.log(keywords);
  };
  //------- handle skillList  ---------------
  function handleSkillSearch(skill) {
    const isSkillAlreadyAdded = skills.some(
      (s) => s.toLowerCase() === skill.skillName
    );

    if (!isSkillAlreadyAdded) {
      setSkills((prevSkills) => [...prevSkills, skill]);
    }

    console.log(skill);
    console.log(skills);
  }
  const handleRemoveSkillSearch = (skill) => {
    setSkills((prevSkills) =>
      prevSkills.filter(
        (prevSkill) =>
          prevSkill.skillName !== skill.skillName ||
          prevSkill.categoryname !== skill.categoryname
      )
    );
    console.log(skill);
    console.log(skills);
  };
  //----------  handle winner  -----------
  const handleWinner = (value) => {
    console.log(value);
    setWinner(value);
  };

  const filteresProjects = projectList.filter((proj) => {
    const projTitle = `${proj.name || ""}`.toLowerCase();
    const projState = proj.state.toLowerCase();
    const searchState = states.map((state) => state.toLowerCase());
    const projKeyWords = proj.keyWords.map((key) => key.toLowerCase());
    const searchKeyWords = keywords.map((key) => key.toLowerCase());
    let projSkills;
    console.log(proj.skillsList);
    if (typeof proj.skillsList !== "undefined") {
      projSkills = (proj.skillsList ?? []).map((skill) => skill.toLowerCase());
    }
    let searchSkills;
    if (typeof skills !== "undefined") {
      searchSkills = skills.map((skill) => skill.toLowerCase());
    }
    const projWinner = proj.winner;

    //------------Match
    const isTitleMatch = projTitle.includes(searchTitle.toLowerCase());
    const isStateMatch =
      searchState.length === 0 || searchState.includes(projState);
    const isKeyWordsMatch =
      searchKeyWords.length === 0 ||
      searchKeyWords.every((word) => projKeyWords.includes(word));
    const isSkillsMatch =
      searchSkills.length === 0 ||
      searchSkills.every((skill) =>
        projSkills.some((projSkill) => projSkill === skill)
      );
    const isWinner = winner && winner === projWinner;

    if (winner === true) {
      return (
        isTitleMatch &&
        isStateMatch &&
        isKeyWordsMatch &&
        isSkillsMatch &&
        isWinner
      );
    } else {
      return isTitleMatch && isStateMatch && isKeyWordsMatch && isSkillsMatch;
    }
  });

  return (
    <IntlProvider locale={locale} messages={languages[locale]}>
          <ToastContainer />

      <div id="findProjectGeneralContainer">
        <Header pageName={<FormattedMessage id="page_name-find-project" />} />
        <main id="findProjectMain">
          <section className="findProjectLeftContainer">
            <div className="findProjectFiltersBox">
              <h1><FormattedMessage id="filters_filter-title" /></h1>
              <ProjectTitleFilterAccordion
                titleSearch={(title_search) => setTitleSearch(title_search)}
              />
              <ProjectStateFilterAccordion
                addStateSearch={(state) => handleStateSearch(state)}
                removeStateSearch={(state) => handleRemoveStateSearch(state)}
              />
              <ProjectKeywordsFilterAccordion
                addKeySearch={(word) => handleKey_WordsSearch(word)}
                removeKeySearch={(word) => handleRemoveKey_WordsSearch(word)}
              />
              <ProjectSkillsFilterAccordion
                addSkillSearch={(skill) => handleSkillSearch(skill)}
                removeSkillSearch={(skillName) =>
                  handleRemoveSkillSearch(skillName)
                }
              />
              <WinnerFilterAccordion
                filter_Winner={(value) => handleWinner(value)}
              />
            </div>
          </section>
          <section className="findProjectRightContainer">
            <FindProjectsList
              allProjects={filteresProjects}
              contests={contests}
            />
          </section>
        </main>
        <Footer />
      </div>
    </IntlProvider>
  );
}
export default FindProject;
