import React, { useEffect, useState,useContext } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../../stores/UserStore";
import "./Home.css";
import UnrestrictedHomeLayout from "./layouts/UnrestrictedHomeLayout";
import ContestManagerLayout from "./layouts/ContestManagerLayout";
import ProjectManagerLayout from "./layouts/ProjectManagerLayout";
import NormalUserLayout from "./layouts/NormalUserLayout";
import { getUserRole } from "./actions/actions";
import { IntlProvider, FormattedMessage } from "react-intl";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Home() {
  const navigate = useNavigate();
  const userId = useStore((state) => state.userId);
  const token = useStore((state) => state.token);
  const profileComplete = useStore((state) => state.profileComplete);
  const contestManager = useStore((state) => state.contestManager);
  const [projMember, setProjMember] = useState(false);
  const [external, setExternal] = useState(false);
  const [projManager, setProjManager] = useState(false);
  const locale = useStore((state) => state.language);
  const [normal, setNormal] = useState(false);

  useEffect(() => {

    if (!userId && profileComplete === false) {
      navigate("/", { replace: true });
    }

    let member = false;
    let manager = false;

    if (!contestManager) {
      getUserRole(token, userId, navigate).then((response) => {
        console.log(response);
        if (response.role === "manager") {
          setProjManager(true);
          manager = true;
        } else if(response.role==="member") {
          setProjMember(true);
          console.log("Member");
          member = true;
        }else{
          setNormal(true)
        }
      });
    }
  }, []);

  return (
    <div>
          <ToastContainer />

      {/* {<UnrestrictedHomeLayout />} */}
      {contestManager && <ContestManagerLayout userId={userId}/>}
      {(projManager || projMember )&& <ProjectManagerLayout userId={userId}/>}
      {normal && <NormalUserLayout userId={userId} />}
    </div>
  );
}

export default Home;
