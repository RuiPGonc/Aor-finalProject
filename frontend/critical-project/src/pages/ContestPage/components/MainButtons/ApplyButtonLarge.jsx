import { useParams, useNavigate } from "react-router-dom";
import React, { useEffect, useState } from "react";
import { useStore } from "../../../../stores/UserStore";
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../../../translations/index";

import { MdOutlineInput } from "react-icons/md";
import { getUserRole } from "../../../Home/actions/actions";
import { applyContest } from "../../actions/actions";
import { getProjectList } from "../../../PersonalArea/actions/Projects";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


function ApplyButtonLarge({ contestId }) {
  const navigate = useNavigate();
  const userId = useStore((state) => state.userId);
  const token = useStore((state) => state.token);
  const profileComplete = useStore((state) => state.profileComplete);
  const contestManager = useStore((state) => state.contestManager);
  const [projManager, setProjManager] = useState(false);
  const [actualProject, setActualProject] = useState({});
  const locale = useStore((state) => state.language);

  useEffect(() => {
    if (!userId && profileComplete === false) {
      navigate("/", { replace: true });
    }

    let manager = false;
    getUserRole(token, userId, navigate).then((response) => {
      console.log(response);

      if (response.role === "manager") {
        setProjManager(true);
        manager = true;
      } else {
        console.log("Member");
        navigate("/home", { replace: true });
      }
    });

    getProjectList(token, userId, userId, navigate).then((response) => {
      console.log(response);
      const proj = response.filter((project) => {
        return project.actual === true;
      });
      console.log(proj[0]);
      setActualProject(proj[0]);
    });
  }, []);

  function applyProject() {
    console.log("Apply project to this contest");
    applyContest(
      token,
      userId,
      contestId,
      actualProject.projectId,
      navigate
    ).then((response) => {
      if (typeof response !== "undefined" && response.status === 200) {
        toast.error("Success!", {
          position: toast.POSITION.TOP_LEFT,
          className: "toast-message",
          hideProgressBar: true,
          autoClose: 3000,
        });
        navigate(`/project-page/${actualProject.projectId}&`, {
          replace: true,
        });
      }
    });
  }

  return (
    <IntlProvider locale={locale} messages={languages[locale]}>
      <ToastContainer />
      <div className="applyButtonLargeDiv" onClick={applyProject}>
        <table className="applyButtonLargeTable">
          <tbody>
            <tr>
              <td className="applyButtonLargeTitleCell">
                <FormattedMessage id="contest_apply" />
              </td>
              <td className="applyButtonLargeIconCell">
                {" "}
                <MdOutlineInput />{" "}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </IntlProvider>
  );
}

export default ApplyButtonLarge;
