import React from "react";
import { useNavigate } from "react-router-dom";
import { FaEnvelope } from "react-icons/fa";

function ProjectChatboxButton(){
    const navigate = useNavigate();

    function goToProjectChatBox() {
      navigate("/project-chatbox", { replace: true });
    }
    
    return(
        <div className="projectPageButtons" onClick={goToProjectChatBox}>
        <table className="projectPageButtonTable">
          <tbody>
            <tr>
              <td className="projectPageButtonTitleCell">PROJECT CHATBOX</td>
              <td className="projectPageButtonIconCell">
                {" "}
                <FaEnvelope />{" "}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    )
}

export default ProjectChatboxButton;