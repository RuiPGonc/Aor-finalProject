import React from "react";
import { useNavigate } from "react-router-dom";
import { FaEnvelope } from "react-icons/fa";
import { RxInput } from "react-icons/rx";

function IncidentsButton(){
    const navigate = useNavigate();

    function goToIncidentsPage() {
      navigate("/incidents", { replace: true });
    }
    
    return(
        <div className="projectPageButtons" onClick={goToIncidentsPage}>
        <table className="projectPageButtonTable">
          <tbody>
            <tr>
              <td className="projectPageButtonTitleCell">INCIDENTS</td>
              <td className="projectPageButtonIconCell">
                {" "}
                <RxInput />{" "}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    )
}

export default IncidentsButton;