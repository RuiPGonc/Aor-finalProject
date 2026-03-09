import React, { useState, useEffect, useRef } from "react";
import { FaRegClone } from "react-icons/fa";
import { useNavigate, useParams } from "react-router-dom";
import { useStore } from "../../../../stores/UserStore";

import { MdOutlineInput } from "react-icons/md";
import { Tooltip } from "@mui/material";
import Modal from "react-bootstrap/Modal";
import {performCloneProject} from "../../actions/actions"
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function CloseButton({projectId,reload_father}) {
    const navigate = useNavigate();
  const userId = useStore((state) => state.userId);
  const token = useStore((state) => state.token);
  const profileComplete = useStore((state) => state.profileComplete);
  const [show, setShow] = useState(false);
const[idClone,setIdClone]=useState()

  function cloneProject(){
    console.log("PROJECT CLONED");
    performCloneProject(token, userId, projectId, navigate).then((response)=>{
      console.log(response);
      console.log(typeof response!=="undefined");
      if(typeof response!=="undefined"){
        reload_father()
       // navigate(`/personal-page/${userId}`, { replace: true });
           navigate(`/project-page/${response}&`, { replace: true });
           window.location.reload(true);
      }
    })
    setShow(false);
  }
  // useEffect(() => {
  //   if (typeof idClone !== "undefined") {
  //     navigate(`/project-page/${idClone}&`, { replace: true });
  //   }
  // }, [idClone, navigate]);


  function handleShow() {
    if (!show){
        setShow(true);
    } else {
        setShow(false);
    }
    
  }
  const handleClose = () => {
    console.log("CLOSE MODAL");
    setShow(false);
    console.log(show);
  };

  return (
    <>    <ToastContainer />
    <div className="projectSmallPageButtonRight" onClick={handleShow}>
      <Tooltip title="clone project">
        <div className="centeredButtonIcon">
          <FaRegClone />{" "}
        </div>
      </Tooltip>

      {/* --- CONFIRMATION MODAL --- */}
      <div>
        <Modal
          contentClassName="modalBox"
          className="changeStateConfirmationModal"
          show={show}
          size="lg"
          centered
        >
          <table className="changeStateConfirmationModalTable">
            <tbody>
              <tr>
                <td
                  colSpan={3}
                  className="changeStateConfirmationModalTitleCell"
                >
                  CONFIRMATION
                </td>
              </tr>
              <tr className="changeStateConfirmationModalTextCell">
                <td
                  colSpan={3}
                  className="changeStateConfirmationModalTextCell"
                >
                  <p>Do you want to clone this project's data?</p>
                </td>
              </tr>
              <tr>
                <td className="changeStateConfirmationModalButtonCell">
                  <input
                    type="button"
                    className="changeStateConfirmationModalCancelButton"
                    onClick={handleShow}
                    value="No"
                  />
                </td>
                <td className="changeStateConfirmationModalSpaceCell"></td>
                <td>
                  <input
                    type="button"
                    className="changeStateConfirmationModalYesButton"
                    onClick={cloneProject}
                    value="Yes"
                  />
                </td>
              </tr>
            </tbody>
          </table>
        </Modal>
      </div>
    </div>
    </>

  );
}

export default CloseButton;
