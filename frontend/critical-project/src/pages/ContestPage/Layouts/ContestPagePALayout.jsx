import { useParams, useNavigate } from "react-router-dom";
import React, { useEffect, useState } from "react";
import { useStore } from "../../../stores/UserStore";

import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import ContestPageInfoBoxPA from "../components/ContestPageInfoBoxPA";
import ContestDescriptionAccordion from "../components/ContestDescriptionAccordion";
import ContestRulesAccordion from "../components/ContestRulesAccordion";
import CandidatesList from "../components/CandidatesList";
import ShowKeywordsBox from "../../ProjectPage/components/ShowKeywordsBox";
import ShowSkillsBox from "../../ProjectPage/components/ShowSkillsBox";
import ShowDescriptionBox from "../../ProjectPage/components/ShowDescriptionBox";
import { getContests } from "../../ProjectPage/actions/contest_actions";
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../../translations/index";

function ContestPagePALayout({ contestId, contestInfo }) {
  const navigate = useNavigate();
  const userId = useStore((state) => state.userId);
  const token = useStore((state) => state.token);
  const profileComplete = useStore((state) => state.profileComplete);
  const contestManager = useStore((state) => state.contestManager);

  const [title, setTitle] = useState();
  const [description, setDescription] = useState();
  const [rules, setRules] = useState();
  const [state, setState] = useState();
  const [competingProjects, setCompeting] = useState([]);
  const [maxAdmission, setMaxAdmission] = useState();
  const [startingDate, setStartingDate] = useState();
  const [applicationsDeadline, setApplicationsDeadline] = useState();
  const [endingDate, SetEndingDate] = useState();
  const [winner, setWinner] = useState();
  const [reload, setReload] = useState();
  const locale = useStore((state) => state.language);

  useEffect(() => {
    if (!contestManager) {
      navigate("/home", { replace: true });
    }
    let contest_info;
    getContests(token, userId, contestId, navigate).then((response) => {
      console.log(response);
      console.log(response[0]);
      //setContestInfo(response[0])
      contest_info = response[0];

      setTitle(contest_info.title);
      setDescription(contest_info.details);
      setRules(contest_info.rules);
      setCompeting(contest_info.projectList_Ids);

      setMaxAdmission(contest_info.num_of_projects);
      setState(contest_info.state);
      setWinner(contest_info.projectWinner_id);

      console.log(contest_info);
      console.log(contest_info.openTimeContest);
      const start_date = contest_info.openTimeContest.split(" ")[0];
      const appl_date = contest_info.closeTimeApply.split(" ")[0];
      const close_cont = contest_info.closeTimeContest.split(" ")[0];

      setStartingDate(start_date);
      setApplicationsDeadline(appl_date);
      SetEndingDate(close_cont);
    });
    setReload(false);
  }, [reload]);

  return (
    <IntlProvider locale={locale} messages={languages[locale]}>
    <div id="contestPageGeneralContainer">
      <Header pageName={<FormattedMessage id="page_name-contest" />} />
      <main id="contestPageMain">
        <section className="contestPageLeftContainer">
          {state && (
            <ContestPageInfoBoxPA
              contestTitle={title}
              contestState={state}
              admissions={maxAdmission}
              startingDate={startingDate}
              applicationsDeadline={applicationsDeadline}
              endingDate={endingDate}
              state={state}
              contestId={contestId}
              reload_father={() => setReload(true)}
              
            />
          )}
        </section>
        <section className="projectPageRightContainer">
          <div className="projectPageRightContentBox">
            <ContestDescriptionAccordion
              description={description}
              contestId={contestId}
              reload_father={() => setReload(true)}
              state={state}
            />
            <ContestRulesAccordion
              rules={rules}
              contestId={contestId}
              reload_father={() => setReload(true)}
              contestTitle={title ? title : ""}
              state={state}
            />
            <CandidatesList
              contestId={contestId}
              competingProjects={competingProjects}
            />
          </div>
        </section>
      </main>
      <Footer />
    </div>
    </IntlProvider>
  );
}

export default ContestPagePALayout;
