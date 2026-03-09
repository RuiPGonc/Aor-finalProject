import { useParams, useNavigate } from "react-router-dom";
import React, { useEffect, useState } from "react";
import { useStore } from "../../stores/UserStore";

import "./ProjectPage.css";
import ProjectPageExternalUserLayout from "./layouts/ProjectPageExternalUserLayout";
import ProjectPageManagerLayout from "./layouts/ProjectPageManagerLayout";
import ProjectPageMemberLayout from "./layouts/ProjectPageMemberLayout";
import ProjectPageAcceptanceLayout from "./layouts/ProjectPageAcceptanceLayout";
import { getProjectMembers } from "./actions/actions";
import { AiOutlineConsoleSql } from "react-icons/ai";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


function ProjectPage({}) {
  const navigate = useNavigate();
  const userId = useStore((state) => state.userId);
  const token = useStore((state) => state.token);
  const profileComplete = useStore((state) => state.profileComplete);
  const contestManager = useStore((state) => state.contestManager);
  
  const [allmembers, setAllMembers] = useState([]);
  const[projMember,setProjMember]=useState(false)
  const [external, setExternal] = useState(false);
  const [projManager, setProjManager] = useState(false);
  const[externalManager,setExternalManager]=useState()
  const{urlInfo}=useParams()
  const [projectId,setProjId] = useState();
  const[contestId,setContestId]=useState(false);

  useEffect(() => {
    if (!userId && profileComplete === false) {
      navigate("/", { replace: true });
    }

    // const urlInfo=`${projId}&contest${contestId}`
    const info = urlInfo.split("&");
    setProjId(info[0])
    if(info[1].includes("contest")){
      const contestInfo=info[1].split("_")
      setContestId(contestInfo[1])

    }else{
      if(contestManager){
        setExternalManager(true)
      }
    }

let member=false;
let manager=false;
    getProjectMembers(token, userId, info[0], navigate).then((response) => {
      setAllMembers(response);
   
      console.log(response)

      if (Array.isArray(response)) {
      for (let i = 0; i < response.length; i++) {
        if (userId === response[i].userId) {
          if (response[i].manager === true) {
            console.log("Manager")
            setProjManager(true);
            manager=true;
          } else {
            setProjMember(true);
            console.log("Member")

            member=true;
          }
        }
      }
      console.log(member)
      if(member===false && manager===false && contestManager===false){
        setExternal(true)
        console.log("External")

      }}
    });

  }, []);

  return (
    <div>
          <ToastContainer />
      {(external ||externalManager)  &&<ProjectPageExternalUserLayout  projectId={projectId}/>}
      {projManager && <ProjectPageManagerLayout projectId={projectId} />}
      {projMember && <ProjectPageMemberLayout  projectId={projectId} member="member"/>}
     {!externalManager && contestManager && typeof contestId !=="undefined" && typeof projectId !=="undefined" && <ProjectPageAcceptanceLayout  projectId={projectId} contestId={contestId}/>}
      {/* chega-se a esta pagina a partir da pagina de concurso quando o manager seleciona o projeto para o ver e aceitar/rejeitar */}
    </div>
  );
}
export default ProjectPage;
