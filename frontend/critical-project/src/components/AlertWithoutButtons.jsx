import React, { useEffect, useState, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useStore } from "../stores/UserStore";

import Accordion from "react-bootstrap/Accordion";
import { Tooltip } from "@mui/material";
import { FaCheck, FaRegTimesCircle } from "react-icons/fa";


function AlertWithButtons(props) {
  const navigate = useNavigate();
  const userId = useStore((state) => state.userId);
  const token = useStore((state) => state.token);
  const profileComplete = useStore((state) => state.profileComplete);
  const [projectId, setProjId] = useState();
  const [contesteId, setContestId] = useState();

  useEffect(() => {
    if (!userId && profileComplete === false) {
      navigate("/", { replace: true });
    }

    // sacar o id do projeto
    const notif = props.alert;
    const regex_idProject = /Project n\.(\d+)\b/;
    const match_Proj = notif.title.match(regex_idProject);
    let id = "";
    if (match_Proj) {
      id = match_Proj[1]; // Os dígitos correspondentes estão no grupo de captura [1]
      setProjId(id);
    }

    // sacar o id do concurso
    const regex_idContest = /Contest n\.(\d+)\b/;
    const match_Contest = notif.title.match(regex_idContest);
    let digits = "";
    if (match_Contest) {
      digits = match_Contest[1]; // Os dígitos correspondentes estão no grupo de captura [1]
      setContestId(digits);
    }
  }, []);

  const handleCheckAlert = (event, alert) => {
    event.stopPropagation();
    props.read();
    console.log(alert.title + " has been read.");
  };

  function read_function() {
    props.read();
  }
  const handleDeleteAlert = (event, alert) => {
    event.stopPropagation();
    console.log(alert.title + " has been deleted.");
  };

  const showCheckIcon = (alert) => {
    if (alert.seen === true) {
      return "none";
    }
  };

  const goToProjectPage = () => {
    console.log(projectId);
    navigate(`/project-page/${projectId}&`);
    console.log("Go to project's page...");
  };

  const goToProjectChatbox = () => {
    console.log(projectId);
    navigate(`/project-chatbox/${projectId}`);
  };

  const goToContestPage = () => {
    navigate(`/contest-page/${contesteId}`, { replace: true });
    console.log("Go to contest's page...id:" + contesteId);
  };

  const goToPersonalChatbox = () => {
    navigate("/chatbox", { replace: true });
  };

  function renderRoutingInfo(alert) {
    if (
      alert.title.substring(0, 30) === "Canceled invitation to Project" ||
      alert.title.substring(0, 33) === "New member application to Project" ||
      alert.title.includes("was cancelled") ||
      alert.title.substring(0, 19) === "Invitation response" ||
      alert.title.substring(0, 26) === "New integration on Project" ||
      alert.title.substring(0, 21) === "Next phase of Contest"
    ) {
      return <p onClick={() => goToProjectPage()}>go to project's page</p>;
    } else if (
      alert.title.substring(0, 24) === "Applications for Contest" ||
      alert.title.substring(0, 20) === "Countdown to Contest" ||
      alert.title.includes("is now finished") ||
      alert.title.substring(0, 18) === "Results of Contest"
    ) {
      return <p onClick={() => goToContestPage()}>go to contest's page</p>;
    } else if (alert.title.substring(0, 27) === "New message in your chatbox") {
      return (
        <p onClick={() => goToPersonalChatbox()}>go to personal chatbox</p>
      );
    } else if (alert.title.substring(0, 27) === "New message in your Project") {
      return (
        <p onClick={() => goToProjectChatbox()}>go to project's chatbox</p>
      );
    }
  }

  return (
    <tr key={props.alert.id} className="alertRow" id={props.alert.id}>
      <td colSpan={3}>
        <Accordion alwaysOpen>
          <Accordion.Item eventKey="0">
            <Accordion.Header>
              <table className="alertAccordionTable">
                <tbody>
                  <tr>
                    <td onClick={() => read_function()} className="alertCell">
                      {props.alert.title}
                    </td>
                    <td className="iconCell">
                      <Tooltip title="mark as read">
                        <div
                          className="checkIconDiv"
                          style={{
                            display: showCheckIcon(props.alert),
                          }}
                        >
                          <FaCheck
                            id="checkAlertItem"
                            onClick={(event) =>
                              handleCheckAlert(event, props.alert)
                            }
                          />
                        </div>
                      </Tooltip>
                    </td>
                  </tr>
                </tbody>
              </table>
            </Accordion.Header>
            <Accordion.Body>
              <div className="alertBodyContainer">
                <table className="personalPageProficiencyTable">
                  <tbody>
                    <tr>
                      <td colSpan={2}>{props.alert.body}</td>
                    </tr>
                    <tr>
                      <td className="alertBodyTableRoutingCell">
                        {renderRoutingInfo(props.alert)}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </Accordion.Body>
          </Accordion.Item>
        </Accordion>
      </td>
    </tr>
  );
}

export default AlertWithButtons;
