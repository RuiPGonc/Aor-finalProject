import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../../../stores/UserStore";
import ProjectsListRow from "../../PersonalArea/components/ProjectsListRow";
import CandidatesListRow from "./CandidatesListRow";
import Form from "react-bootstrap/Form";
import { getProjectList } from "../../PersonalArea/actions/Projects";
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../../translations/index";

function CandidatesList({contestId,competingProjects}){
  const navigate = useNavigate();
  const userId = useStore((state) => state.userId);
  const token = useStore((state) => state.token);
  const profileComplete = useStore((state) => state.profileComplete);
  const locale = useStore((state) => state.language);

  const[projectList,setProjectLisst]=useState([]);
  const [orderProjects,setOrderProjects]=useState([])
 

useEffect(() => {
    if (!userId && profileComplete === false) {
      navigate("/", { replace: true });
    }

   // getProjectList(token,userId,navigate).then((response)=>{

      // const uniqueProjects = {};
      // response.forEach(project => {
      //   if (!uniqueProjects[project.id]) {
      //     uniqueProjects[project.id] = project;
      //   }
      // });

      // setProjectLisst(Object.values(uniqueProjects));

//       setXXX( [...Object.values(uniqueProjects),
//   { projectName: "Abril", projectId: 2, actual: false, creationDate: "2023/04/06",state: "Cancelled"}, 
//    { projectName: "Maio", projectId: 3, actual: false, creationDate: "2023/05/06",state: "Planing"}, 
//     { projectName: "Junho", projectId: 4, actual: false, creationDate: "2023/06/15",state: "Accepted"},
// ])

  //  })
  console.log(competingProjects)
  },[])

  function addSeeProj(projId){
    console.log(projId)
    const urlInfo=`${projId}&contest_${contestId}`
    navigate(`/project-page/${urlInfo}`)
  }

  function handleSortChange(event) {
    const selectedValue = event.target.value;
    switch (selectedValue) {
      case '1':
        console.log("1")
    // Ordenar por data de criação (mais recente primeiro)
    competingProjects.sort((a, b) => new Date(a.creationDate) - new Date(b.creationDate));
        break;
      case '2':
        console.log("2")
        // Ordenar por data de criação (mais antiga primeiro)
        competingProjects.sort((a, b) => new Date(b.creationDate) - new Date(a.creationDate));
        break;
      case '3':
        console.log("3")
        // Ordenar por estado do projeto
        competingProjects.sort((a, b) => a.state.localeCompare(b.state));
        break;
      default:
        // Valor selecionado inválido
        return;
    }
  //setProjectLisst([...projectList]);
  setOrderProjects([...competingProjects]);

  }

    return(
      <IntlProvider locale={locale} messages={languages[locale]}>
        <div className="competingProjectsListBox">
        <table className="competingProjectsList">
          <tbody>
            <tr>
              <td colSpan={4} className="competingProjectsListTitleCell">
              <FormattedMessage id="contest_competing" />
              </td>
            </tr>
            {competingProjects.map((proj)=>(
                  <CandidatesListRow title={proj.title} reference={`REF-PROJECT#${proj.projId}`} state={proj.state} onClick={()=>addSeeProj(proj.projId)}/>
                ))}
          </tbody>
        </table>
      </div>
      </IntlProvider>
    )
}

export default CandidatesList;