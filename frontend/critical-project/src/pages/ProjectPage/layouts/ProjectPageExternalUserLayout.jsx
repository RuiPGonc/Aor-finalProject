import { useParams, useNavigate } from "react-router-dom";
import React, { useEffect, useState } from "react";
import { useStore } from "../../../stores/UserStore";

import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import ProjectPageInfoBox from "../components/projectInfoBox/ProjectPageInfoBox";
import ShowKeywordsBox from "../components/ShowKeywordsBox";
import ShowSkillsBox from "../components/ShowSkillsBox";
import ShowDescriptionBox from "../components/ShowDescriptionBox";
import { getProjectInfo } from "../actions/actions";
import { getContestWinners } from "../../ContestPage/actions/actions";
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../../translations/index";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function ProjectPageExternalUserLayout() {
  const navigate = useNavigate();
  const userId = useStore((state) => state.userId);
  const token = useStore((state) => state.token);
  const profileComplete = useStore((state) => state.profileComplete);
  const contestManager = useStore((state) => state.contestManager);
  const { urlInfo } = useParams();
  const [description, setDescription] = useState();
  const [keywords, setKeyWords] = useState([]);
  const [skills, setSkills] = useState([]);
  const [resources, setResources] = useState([]);
  const [planification, setPlanification] = useState([]);
  const [state, setState] = useState();
  const [lab, setLab] = useState();
  const [name, setname] = useState();
  const [members, setMembers] = useState([]);
  const [maxMembers, setmaxMembers] = useState();
  const [emptyMembers, setEmptyMembers] = useState();
  const [duration, setDuration] = useState();
  const [projInfo, setProjInfo] = useState([]);
  const [projectId, setProjectId] = useState();
  const [winner, setWinner] = useState();
  const [contestWinner, setContestWinner] = useState();
  const locale = useStore((state) => state.language);

  useEffect(() => {
    if (!userId && profileComplete === false) {
      navigate("/", { replace: true });
    }
    const info = urlInfo.split("&");
    setProjectId(info[0]);
    let proj_id = info[0];
    getContestWinners(token, userId, navigate).then((response) => {
      const foundWinner = response.find((proj) => {
        return proj.projectWinner_id === Number(proj_id);
      });

      if (typeof foundWinner == "undefined") {
        setWinner(false);
      } else {
        setWinner(true);
        setContestWinner(foundWinner);
      }
    });

    getProjectInfo(token, userId, info[0], navigate).then((response) => {
      console.log(response);
      setProjInfo(response);
      setDescription(response.description);
      setKeyWords(response.keyWords);
      setResources(response.resources);
      setSkills(response.skillsList);
      setState(convertState(response.state));
      setLab(response.workPlace);
      setname(response.name);
      setMembers(response.memberInfo);
      setmaxMembers(response.numMembers);
      setDuration(response.duration);
      setWinner(response.winner);

      const maxMembers = response.numMembers;
      const actualMembers = response.memberInfo.length;
      const empty = maxMembers - actualMembers;
      setEmptyMembers(empty);
    });
  }, []);

  function convertState(state) {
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
  return (
    <IntlProvider locale={locale} messages={languages[locale]}>
      <ToastContainer />
      <div id="projectPageGeneralContainer">
        <Header pageName={<FormattedMessage id="page_name-project" />} />
        <main id="projectPageMain">
          <section className="projectPageLeftContainer">
            <ProjectPageInfoBox
              projectTitle={name}
              projectState={state}
              lab={lab}
              members={members}
              emptyMembers={emptyMembers}
              winner={winner}
              contestWinner={contestWinner}
              projectId={projectId}
            />
          </section>
          <section className="projectPageRightContainer">
            <div className="projectPageRightContentBox">
              <ShowDescriptionBox info={description} />
              <ShowKeywordsBox info={keywords} />
              <ShowSkillsBox info={skills} />
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </IntlProvider>
  );
}

export default ProjectPageExternalUserLayout;
