import { useParams, useNavigate } from "react-router-dom";
import React, { useEffect, useState } from "react";
import { useStore } from "../../../stores/UserStore";

import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import ProjectPageInfoBoxML from "../components/projectInfoBox/ProjectPageInfoBoxML";
import ProjectChatboxButtonSmall from "../components/mainButtons/ProjectChatboxButtonSmall";
import ProjectChatboxButtonMedium from "../components/mainButtons/ProjectChatboxButtonMedium";
import IncidentsButtonMedium from "../components/mainButtons/IncidentsButtonMedium";
import ApplyButton from "../components/mainButtons/ApplyButton";
import IncidentsButtonSmall from "../components/mainButtons/IncidentsButtonSmall";
import ProjectDescriptionAccordion from "../components/accordions/ProjectDescriptionAccordion";
import ProjectKeywordsAccordion from "../components/accordions/ProjectKeywordsAccordion";
import ProjectSkillsAccordion from "../components/accordions/ProjectSkillsAccordion";
import ProjectResourcesAccordion from "../components/accordions/ProjectResourcesAccordion";
import ProjectPlanAccordion from "../components/accordions/ProjectPlanAccordion";
import { getProjectInfo, getProjectTasks } from "../actions/actions";
import ProjectPlanAccordionGantt_ from "../components/accordions/ProjectPlanAccordionGantt_";
import { getContestWinners } from "../../ContestPage/actions/actions";
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../../translations/index";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function ProjectPageManagerLayout({ projectId }) {
  const navigate = useNavigate();
  const userId = useStore((state) => state.userId);
  const token = useStore((state) => state.token);
  const profileComplete = useStore((state) => state.profileComplete);
  const [duration, setDuration] = useState();
  const locale = useStore((state) => state.language);

  const [reload, setReload] = useState();
  const [projInfo, setProjInfo] = useState([]);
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
  const [creationDate, setCreationDate] = useState();
  //const moment = require('moment');
  const [winner, setWinner] = useState();
  const [contestWinner, setContestWinner] = useState();

  useEffect(() => {
    if (!userId && profileComplete === false) {
      navigate("/", { replace: true });
    }
    getProjectInfo(token, userId, projectId, navigate).then(
      (response) => {
        setProjInfo(response);
        setDescription(response.description);
        setKeyWords(response.keyWords);
        setResources(response.resources);
        setSkills(response.skillsList);
        setState(response.state);
        setLab(response.workPlace);
        setname(response.name);
        setMembers(response.memberInfo);
        setmaxMembers(response.numMembers);
        setDuration(response.duration);
        const formattedDate = response.creationDate.split("T")[0];
        setCreationDate(formattedDate);

        const maxMembers = response.numMembers;
        const actualMembers = response.memberInfo.length;
        const empty = maxMembers - actualMembers;
        setEmptyMembers(empty);

        console.log(response);

        setReload(false);
      },
      [reload]
    );

    getContestWinners(token, userId, navigate).then((response) => {
      const foundWinner = response.find((proj) => {
        return proj.projectWinner_id === Number(projectId);
      });

      if (typeof foundWinner == "undefined") {
        setWinner(false);
      } else {
        setWinner(true);
        setContestWinner(foundWinner);
      }
    });

    getProjectTasks(token, userId, projectId, 0, navigate).then((response) => {
      setPlanification(response);
      console.log(response);
      //getProjectDuration(response)
      //get_ProjectDuration(response)
    });

    setReload(false);
  }, [reload]);

  const renderButtonsLayout = (state) => {
    if (state === "2") {
      return (
        <>
          <IncidentsButtonSmall projectId={projectId} />
          <ProjectChatboxButtonSmall projectId={projectId} />
          <ApplyButton />
        </>
      );
    } else {
      return (
        <>
          <IncidentsButtonMedium projectId={projectId} />
          <ProjectChatboxButtonMedium projectId={projectId} />
        </>
      );
    }
  };

  function descriptionEdited(newdescription) {
    setDescription(newdescription);
  }

  return (
    <IntlProvider locale={locale} messages={languages[locale]}>
      <ToastContainer />
      <div id="projectPageGeneralContainer">
        <Header pageName={<FormattedMessage id="page_name-project" />} />
        <main id="projectPageMain">
          <section className="projectPageLeftContainer">
            <div className="projectPageLeftElementsBox">
              {state && (
                <ProjectPageInfoBoxML
                  projectTitle={name}
                  projectState={state}
                  lab={lab}
                  members={members}
                  emptyMembers={emptyMembers}
                  maxMembers={maxMembers}
                  projectId={projectId}
                  reload_father={() => setReload(true)}
                  winner={winner}
                  contestWinner={contestWinner}
                />
              )}
              <div className="projectPageButtonsContainer">
                {renderButtonsLayout(state)}
              </div>
            </div>
          </section>
          <section className="projectPageRightContainer">
            <div className="projectPageRightContentBox">
              <ProjectDescriptionAccordion
                description={description}
                projectId={projectId}
                updateDescription={(newdescription) =>
                  descriptionEdited(newdescription)
                }
                memberType={"manager"}
                state={state}
              />
              <ProjectKeywordsAccordion
                keywords={keywords}
                projectId={projectId}
                reload_father={() => setReload(true)}
                memberType={"manager"}
                state={state}
              />
              <ProjectSkillsAccordion
                skills={skills ? skills : []}
                projectId={projectId}
                reload_father={() => setReload(true)}
                memberType={"manager"}
                state={state}
              />
              <ProjectResourcesAccordion
                resources={resources}
                projectId={projectId}
                reload_father={() => setReload(true)}
                memberType={"manager"}
                state={state}
              />
              {state && (
                <ProjectPlanAccordionGantt_
                  projectId={projectId}
                  reload_father={() => setReload(true)}
                  duration={duration}
                  title={name}
                  memberType={"manager"}
                  state={state}
                />
              )}
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </IntlProvider>
  );
}

export default ProjectPageManagerLayout;
