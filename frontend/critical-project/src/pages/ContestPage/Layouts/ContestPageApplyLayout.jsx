import { useParams, useNavigate } from "react-router-dom";
import React, { useEffect, useState } from "react";
import { useStore } from "../../../stores/UserStore";
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../../translations/index";

import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import ContestPageInfoBoxApply from "../components/ContestPageInfoBoxApply";
import ContestRulesAccordion from "../components/ContestRulesAccordion";
import ContestDescriptionBox from "../components/ContestDescriptionBox";
import ContestRulesBox from "../components/ContestRulesBox";
import ProjectChatboxButtonSmall from "../../ProjectPage/components/mainButtons/ProjectChatboxButtonSmall";
import IncidentsButtonSmall from "../../ProjectPage/components/mainButtons/IncidentsButtonSmall";
import ApplyButton from "../../ProjectPage/components/mainButtons/ApplyButton";
import ApplyButtonLarge from "../components/MainButtons/ApplyButtonLarge";
import { getContests } from "../../ProjectPage/actions/contest_actions";

function ContestPageApplyLayout({ contestId }) {
  const navigate = useNavigate();
  const userId = useStore((state) => state.userId);
  const token = useStore((state) => state.token);
  const profileComplete = useStore((state) => state.profileComplete);
  const contestManager = useStore((state) => state.contestManager);
  const locale = useStore((state) => state.language);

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

  useEffect(() => {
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

      if (contest_info.state === "Open") {
        document.getElementById("btn_apply").style.display = "block";
        document.getElementById("infoBoxApply").style.display = "block";
      } else {
        document.getElementById("btn_apply").style.display = "none";
        document.getElementById("infoBoxApply").style.display = "none";
      }
    });
    setReload(false);
  }, [reload]);

  return (
    <IntlProvider locale={locale} messages={languages[locale]}>
      <div id="contestPageGeneralContainer">
        <Header pageName={<FormattedMessage id="page_name-contest" />} />
        <main id="contestPageMain">
          <section className="contestPageLeftContainer">
            <div id="infoBoxApply">
              <ContestPageInfoBoxApply
                contestTitle={title ? title : ""}
                contestState={state}
                admissions={maxAdmission}
                startingDate={startingDate}
                applicationsDeadline={applicationsDeadline}
                endingDate={endingDate}
                state={state}
              />
            </div>
            <div id="btn_apply" className="projectPageButtonsContainer">
              <ApplyButtonLarge contestId={contestId} />
            </div>
          </section>
          <section className="projectPageRightContainer">
            <div className="projectPageRightContentBox">
              <ContestDescriptionBox description={description} />
              {/* <ContestRulesAccordion /> */}
              <ContestRulesBox rules={rules} />
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </IntlProvider>
  );
}

export default ContestPageApplyLayout;
