import React, { useEffect, useState, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useStore } from "../stores/UserStore";

import Accordion from "react-bootstrap/Accordion";
import { Tooltip } from "@mui/material";
import { FaCheck, FaRegTimesCircle } from "react-icons/fa";
import { InviteResponse } from "./Actions/actions";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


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

  const refuseInvitation = (notif) => {
    InviteResponse(token, userId, notif.id, false, navigate).then(
      (response) => {
        if (typeof response !== "undefined" && response.status === 200) {
          console.log("Invitation refused!");
          toast.info("Invitation refused!"  , {
            position: toast.POSITION.TOP_LEFT,
            className: "toast-message",
            hideProgressBar: true,
            autoClose: 3000,
          });
          window.location.reload(true);
        }
      }
    );
  };

  const acceptInvitation = (notif) => {
    console.log(notif.id);
    InviteResponse(token, userId, notif.id, true, navigate).then((response) => {
      console.log(response);
      if (typeof response !== "undefined" && response.status === 200) {
        console.log("Invitation accepted!");
        toast.info("Invitation accepted!"  , {
          position: toast.POSITION.TOP_LEFT,
          className: "toast-message",
          hideProgressBar: true,
          autoClose: 3000,
        });
        window.location.reload(true);
      }
    });
  };
  const goToProjectPage = () => {
    navigate(`/project-page/${projectId}&`);
    console.log("Go to project's page...");
  };

  return (
    <><ToastContainer />
    <tr key={props.alert.id} className="alertRow" id={props.alert.id}>
      <td colSpan={3}>
        <Accordion alwaysOpen>
          <Accordion.Item eventKey="0">
            <Accordion.Header>
              <table className="alertAccordionTable">
                <tbody>
                  <tr>
                    <td className="alertCell" onClick={() => read_function()}>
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
                <table className="alertBodyTable">
                  <tbody>
                    <tr>
                      <td colSpan={2}>{props.alert.body}</td>
                    </tr>
                    <tr>
                      <td className="alertBodyTableRoutingCell">
                        <p onClick={goToProjectPage}>go to project's page</p>
                      </td>
                    </tr>
                    <tr>
                      {!props.alert.response ? (
                        <td
                          id="btn_acept_decline"
                          className="alertBodyTableButtonsCell"
                        >
                          <input
                            type="button"
                            value="refuse"
                            className="alertBodyRefuseButton"
                            onClick={() => refuseInvitation(props.alert)}
                          />
                          <input
                            type="button"
                            value="accept"
                            className="alertBodyAcceptButton"
                            onClick={() => acceptInvitation(props.alert)}
                          />
                        </td>
                      ) : (
                        <td className="alertBodyTableButtonsCell">
                          <input
                            type="button"
                            value="not applicable"
                            className="alertBodyResponseButton"
                            disabled
                          />
                        </td>
                      )}
                    </tr>
                  </tbody>
                </table>
              </div>
            </Accordion.Body>
          </Accordion.Item>
        </Accordion>
      </td>
    </tr>
    </>
  );
}

export default AlertWithButtons;
