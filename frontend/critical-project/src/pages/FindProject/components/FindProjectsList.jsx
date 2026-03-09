import React, { useEffect, useState } from "react";
import { useAsyncError, useNavigate } from "react-router-dom";
import { useStore } from "../../../stores/UserStore";
import ProjectsListRow from "../../PersonalArea/components/ProjectsListRow";
import Form from "react-bootstrap/Form";
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../../translations/index";
import {
  getProjectList,
  getAllProjects,
} from "../../PersonalArea/actions/Projects";
import { getContestWinners } from "../../ContestPage/actions/actions";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function FindProjectsList(props) {
  const navigate = useNavigate();
  const [sortOption, setSortOption] = useState("");
  const locale = useStore((state) => state.language);

  console.log(props.allProjects)
  const handleSortChange = (event) => {
    const selectedOption = event.target.value;
    setSortOption(selectedOption);
  };

  function contestInfo(proj_id) {
    console.log(proj_id);
    const foundContest = props.contests.find((proj) => {
      return proj.projectWinner_id === Number(proj_id);
    });
    return foundContest;
  }

  function addSeeProj(projId) {
    navigate(`/project-page/${projId}&`);
  }

  function sortProjects(proj) {
    //const selectedValue = event.target.value;
    switch (sortOption) {
      case "1":
        // Ordenar por data de criação (mais recente primeiro)
        return proj.sort(
          (a, b) => new Date(a.creationDate) - new Date(b.creationDate)
        );
      case "2":
        // Ordenar por data de criação (mais antiga primeiro)
        return proj.sort(
          (a, b) => new Date(b.creationDate) - new Date(a.creationDate)
        );
      case "3":
        console.log("3");
        // Ordenar por estado do projeto
        return proj.sort((a, b) => a.state.localeCompare(b.state));
        case "4":
          console.log("4");
          // Ordenar por número de vagas disponiveis
          proj.sort((a, b) => {
            const vacanvies_A=a.numMembers- (a.memberInfo ? a.memberInfo.length : 0);
            const vacanvies_B=b.numMembers- (b.memberInfo ? b.memberInfo.length : 0);
            return  vacanvies_B-vacanvies_A});
      default:
        // Valor selecionado inválido
        return proj;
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
                <FormattedMessage id="projects_title" />
              </td>
              <td colSpan={4} className="personalPageProjectsListSelectCell">
                <Form.Select
                  className="personalPageProjectsListSort"
                  onChange={(e) => setSortOption(e.target.value)}
                >
                  <option><FormattedMessage id="projects_sort" /></option>
                  <option value="2"><FormattedMessage id="projects_creation-date-newest" /></option>
                  <option value="1"><FormattedMessage id="projects_creation-date-oldest" /></option>
                  <option value="3"><FormattedMessage id="projects_creation-state" /></option>
                  <option value="4"><FormattedMessage id="filters_vacancies" /></option>
                </Form.Select>
              </td>
            </tr>
            {props.allProjects &&
              sortProjects(props.allProjects).map((proj) => (
                <ProjectsListRow
                  title={proj.name}
                  date={proj.creationDate}
                  state={proj.state}
                  current={proj.actual}
                  winner={proj.winner ? contestInfo(proj.idProjeto) : false}
                  onClick={() => addSeeProj(proj.idProjeto)}
                />
              ))}
          </tbody>
        </table>
      </div>
    </IntlProvider>
  );
}

export default FindProjectsList;
