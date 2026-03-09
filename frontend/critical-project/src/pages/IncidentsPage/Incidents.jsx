import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useStore } from "../../stores/UserStore";

import "./Incidents.css";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import LogEntry from "./components/LogEntry";
import AddIncidentForm from "./components/AddIncidenForm";
import BackButton from "../../components/BackButton";
import { getProjIncidents ,addNewIncident} from "./actions/actions";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Incidents() {
  const navigate = useNavigate();
  const userId = useStore((state) => state.userId);
  const token = useStore((state) => state.token);
  const profileComplete = useStore((state) => state.profileComplete);
  const [reload, setReload] = useState();

  const [allIncidents, setAllIncidents] = useState([]);
  const { projectId } = useParams();
  const logsContainerRef = useRef(null);
 

  useEffect(() => {
    if (!userId && profileComplete === false) {
      navigate("/", { replace: true });
    }

    getProjIncidents(token, userId, projectId, navigate).then((response) => {
      setAllIncidents(response);
      console.log(response)
    });
    setReload(false)
  }, [reload]);

  function newIncident(incidentText){
    addNewIncident(token, userId, projectId,incidentText, navigate)
    setReload(true)
  }

  // carrega a caixa de entradas 'scrolled down'
  useEffect(() => {
    const logsContainer = logsContainerRef.current;
    logsContainer.scrollTop = logsContainer.scrollHeight;
  }, [allIncidents])


  return (
    <>    <ToastContainer />
    <div id="incidentsGeneralContainer">
      <Header pageName="INCIDENTS" />
      <main id="incidentsMain">
        <BackButton route={`/project-page/${projectId}&`} />
        <div className="incidentsSizeContainer">
          <div className="incidentsInfoMainContainer">
            <div className="logEntryBox" ref={logsContainerRef}>
              {allIncidents
                ? allIncidents.map((incident) =>
                    incident.incidentText ? (
                      <LogEntry
                        time={incident.timeMark}
                        text={incident.incidentText}
                        author={
                          incident.firstName && incident.lastName
                            ? incident.firstName + " " + incident.lastName
                            : "System"}
                      />
                    ) : null
                  )
                : ""}
            </div>

            <AddIncidentForm onClick={(incidentText)=>newIncident(incidentText)}/>
          </div>
        </div>
      </main>
      <Footer />
    </div>
    </>

  );
}
export default Incidents;
