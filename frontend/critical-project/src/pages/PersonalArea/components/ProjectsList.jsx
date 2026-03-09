import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../../../stores/UserStore";
import ProjectsListRow from "./ProjectsListRow";
import Form from "react-bootstrap/Form";
import { getProjectList } from "../actions/Projects";
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../../translations/index";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function ProjectsList({ page_userId }) {
  const navigate = useNavigate();
  const userId = useStore((state) => state.userId);
  const token = useStore((state) => state.token);
  const profileComplete = useStore((state) => state.profileComplete);
  const locale = useStore((state) => state.language);

  const [projectList, setProjectLisst] = useState([]);
  const [XXX, setXXX] = useState([]);

  useEffect(() => {
    if (!userId && profileComplete === false) {
      navigate("/", { replace: true });
    }
    getProjectList(token, userId, page_userId, navigate).then((response) => {
      console.log(response);
      const uniqueProjects = {};
      response.forEach((project) => {
        if (!uniqueProjects[project.projectId]) {
          uniqueProjects[project.projectId] = project;
        }
      });

      setProjectLisst(Object.values(uniqueProjects));
      console.log(uniqueProjects);
    });
  }, []);

  function addSeeProj(projId) {
    navigate(`/project-page/${projId}&`);
  }

  function handleSortChange(event) {
    const selectedValue = event.target.value;
    switch (selectedValue) {
      case "1":
        console.log("1");
        // Ordenar por data de criação (mais recente primeiro)
        projectList.sort(
          (a, b) => new Date(a.creationDate) - new Date(b.creationDate)
        );
        break;
      case "2":
        console.log("2");
        // Ordenar por data de criação (mais antiga primeiro)
        projectList.sort(
          (a, b) => new Date(b.creationDate) - new Date(a.creationDate)
        );
        break;
      case "3":
        console.log("3");
        // Ordenar por estado do projeto
        projectList.sort((a, b) => a.state.localeCompare(b.state));
        break;
      default:
        // Valor selecionado inválido
        return;
    }
    //setProjectLisst([...projectList]);
    setProjectLisst([...projectList]);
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
                  onChange={handleSortChange}
                >
                  <option><FormattedMessage id="projects_sort" /></option>
                  <option value="1"><FormattedMessage id="projects_creation-date-newest" /></option>
                  <option value="2"><FormattedMessage id="projects_creation-date-oldest" /></option>
                  <option value="3"><FormattedMessage id="projects_creation-state" /></option>
                </Form.Select>
              </td>
            </tr>
            {projectList.map((proj) => (
              <ProjectsListRow
                title={proj.projectName}
                date={proj.creationDate}
                state={proj.state}
                current={proj.actual}
                onClick={() => addSeeProj(proj.projectId)}
              />
            ))}
          </tbody>
        </table>
      </div>
    </IntlProvider>
  );
}

export default ProjectsList;
