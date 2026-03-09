import { useParams, useNavigate } from "react-router-dom";
import React, { useEffect, useState } from "react";
import { useStore } from "../../stores/UserStore";

import "./ContestPage.css";
import ContestPagePALayout from "./Layouts/ContestPagePALayout";
import ContestPagePBLayout from "./Layouts/ContestPagePBLayout";
import ContestPageApplyLayout from "./Layouts/ContestPageApplyLayout";
import { getContests } from "../ProjectPage/actions/contest_actions";
import { getUserRole } from "../Home/actions/actions";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function ContestPage({}) {
  const navigate = useNavigate();
  const userId = useStore((state) => state.userId);
  const token = useStore((state) => state.token);
  const profileComplete = useStore((state) => state.profileComplete);
  const contestManager = useStore((state) => state.contestManager);
  const [projMember, setProjMember] = useState(false);
  const [external, setExternal] = useState(false);
  const [projManager, setProjManager] = useState(false);
  const [contestState, setcontestState] = useState();
  const { contestId } = useParams();
  const { apply } = useParams();

  const [contestInfo, setContestInfo] = useState({});

  useEffect(() => {
    if (!userId && profileComplete === false) {
      navigate("/", { replace: true });
    }
    let x = Boolean(apply);

    let member = false;
    let manager = false;
    getUserRole(token, userId, navigate).then((response) => {
      console.log(response);
      if (response.role === "manager") {
        setProjManager(true);
        manager = true;
      } else {
        setProjMember(true);
        console.log("Member");
        member = true;
      }
    });
    console.log(
      (!contestManager && !projManager && apply === "false") ||
        (projManager && contestState !== "Open")
    );

    getContests(token, userId, contestId, navigate).then((response) => {
      // console.log(response)
      console.log(response[0]);
      setcontestState(response[0].state);
      setContestInfo(response[0]);
    });

  }, []);

  return (
    <div>
          <ToastContainer />

      {/* Perfil A - Gestor de concurso */}
      {contestManager && (
        <ContestPagePALayout
          contestId={contestId}
          contestInfo={contestInfo ? contestInfo : {}}
        />
      )}
      {/* Perfil B - utilizador normal */}
      {(((!contestManager && !projManager && apply === "false") || (projManager && contestState !== "Open")) 
          && (
          <ContestPagePBLayout
            contestId={contestId}
            contestInfo={contestInfo ? contestInfo : {}}
          />
        ))}
            {!contestManager && projMember&& (
          <ContestPagePBLayout
            contestId={contestId}
            contestInfo={contestInfo ? contestInfo : {}}
          />
        )}
      {/* Perfil B - manager de projeto */}
      {projManager && contestState == "Open" && (
        <ContestPageApplyLayout contestId={contestId} />
      )}
    </div>
  );
}
export default ContestPage;
