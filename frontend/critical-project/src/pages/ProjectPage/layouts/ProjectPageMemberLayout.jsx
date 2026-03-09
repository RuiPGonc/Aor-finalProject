import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useStore } from "../../../stores/UserStore";

import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import ApplyButton from "../components/mainButtons/ApplyButton";
import CloneButton from "../components/mainButtons/CloneButton"
import ProjectChatboxButtonMedium from "../components/mainButtons/ProjectChatboxButtonMedium";
import ProjectChatboxButtonSmall from "../components/mainButtons/ProjectChatboxButtonSmall";
import IncidentsButtonMedium from "../components/mainButtons/IncidentsButtonMedium";
import IncidentsButtonSmall from "../components/mainButtons/IncidentsButtonSmall";
import ProjectDescriptionAccordion from "../components/accordions/ProjectDescriptionAccordion";
import ProjectKeywordsAccordion from "../components/accordions/ProjectKeywordsAccordion";
import ProjectSkillsAccordion from "../components/accordions/ProjectSkillsAccordion";
import ProjectResourcesAccordion from "../components/accordions/ProjectResourcesAccordion";
import ProjectPlanAccordion from "../components/accordions/ProjectPlanAccordion";
import ProjectPageInfoBoxMemberLayout from "../components/projectInfoBox/ProjectPageInfoBoxMemberLayout";
import {getProjectInfo} from "../actions/actions"
import ProjectPlanAccordionGantt_ from "../components/accordions/ProjectPlanAccordionGantt_";
import{getContestWinners} from "../../ContestPage/actions/actions"
import { useColorScheme } from "@mui/material";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


function ProjectPageMemberLayout({projectId,member}) {
  const navigate = useNavigate();
  const userId = useStore((state) => state.userId);
  const token = useStore((state) => state.token);
  const profileComplete = useStore((state) => state.profileComplete);
  const contestManager = useStore((state) => state.contestManager);

  const[reload,setReload]=useState()
  const[projInfo,setProjInfo]=useState([])
  const[description,setDescription]=useState()
  const[keywords,setKeyWords]=useState([])
  const[skills,setSkills]=useState([])
  const[resources,setResources]=useState([])
  const[planification,setPlanification]=useState([])
  const[state,setState]=useState()
  const[lab,setLab]=useState()
  const[name,setname]=useState()
  const[members,setMembers]=useState([])
  const[maxMembers,setmaxMembers]=useState()
  const[emptyMembers,setEmptyMembers]=useState()
  const[duration,setDuration]=useState()
  
  useEffect(() => {
    if (!userId && profileComplete === false) {
      navigate("/", { replace: true });
    }

    if(member!=="member"){
      navigate("/find-project", { replace: true });
    }
    getProjectInfo(token,userId,projectId,navigate).then((response)=>{
      setProjInfo(response);
      setDescription(response.description)
      setKeyWords(response.keyWords);
      setResources(response.resources)
      setSkills(response.skillsList)
      setState(response.state)
      console.log(response.state)
      setLab(response.workPlace)
      setname(response.name)
      setMembers(response.memberInfo)
      setmaxMembers(response.numMembers)
      setDuration(response.duration)
      
      console.log(response)

      const maxMembers=response.numMembers;
      const actualMembers=response.memberInfo.length;
      const empty=maxMembers-actualMembers;
      setEmptyMembers(empty) 
    })    


    setReload(false)  
  },[state,reload])

const renderButtonsLayout = (state) => {
  if (state === "6" || state === "7" || state === "11") {
    return (
      <>
        <IncidentsButtonSmall projectId={projectId} />
        <ProjectChatboxButtonSmall projectId={projectId} />
        <CloneButton projectId={projectId} reload_father={()=>setReload(true)} />
      </>
    );
  } else {
    return (
      <>
        <IncidentsButtonMedium projectId={projectId} />
        <ProjectChatboxButtonMedium projectId={projectId}/>
      </>
    );
  }
};


  return (
    <><ToastContainer />
    <div id="projectPageGeneralContainer">
      <Header pageName="PROJECT PAGE" />
      <main id="projectPageMain">
        <section className="projectPageLeftContainer">
          <div className="projectPageLeftElementsBox">
          {state && (  <ProjectPageInfoBoxMemberLayout
              projectTitle={name}
              projectState={(state)}
              lab={lab}
              members={members?members:[]}
              emptyMembers={emptyMembers}
              maxMembers={maxMembers}
              projectId={projectId}
            />)}
            <div className="projectPageButtonsContainer">
              {renderButtonsLayout(state)}
              
            </div>
          </div>
        </section>
        <section className="projectPageRightContainer">
          <div className="projectPageRightContentBox">
            <ProjectDescriptionAccordion description={description} projectId={projectId} memberType={"member"} />
            <ProjectKeywordsAccordion keywords={keywords} projectId={projectId} memberType={"member"}/>
            <ProjectSkillsAccordion skills={skills?skills:[]} projectId={projectId} memberType={"member"}/>
            <ProjectResourcesAccordion resources={resources?resources:[]} projectId={projectId} memberType={"member"}/>
            {<ProjectPlanAccordionGantt_  projectId={projectId} reload_father={()=>setReload(true)} duration={duration} title={name} memberType={"member"} state={state}/>}
            {/* <ProjectPlanAccordion planification={planification} projectId={projectId} memberType={"member"}/> */}
          </div>
        </section>
      </main>
      <Footer />
    </div>
    </>
  );
}

export default ProjectPageMemberLayout;
