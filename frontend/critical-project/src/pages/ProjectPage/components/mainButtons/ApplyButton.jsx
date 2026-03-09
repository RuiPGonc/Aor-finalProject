import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useStore } from "../../../../stores/UserStore";

import { MdOutlineInput, MdClose } from "react-icons/md";
import { Tooltip } from "@mui/material";
import Modal from "react-bootstrap/Modal";

import AddResourceForm from "../accordions/addResourceForm";
import EditProjectResourcesRow from "../accordions/EditProjectResourcesRow";
import ApplyToContestRow from "./ApplyToContestsRow";
import { getContests } from "./../../actions/contest_actions";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function ApplyButton() {
  const navigate = useNavigate();
  const userId = useStore((state) => state.userId);
  const token = useStore((state) => state.token);
  const profileComplete = useStore((state) => state.profileComplete);
  const [reload, setReload] = useState();
  const [contests, setContests] = useState([]);

  const [show, setShow] = useState(false);
  //-------------------------------------------
  function handleShow(e) {
    e.stopPropagation();
    setShow(true);
  }
  const handleClose = (e) => {
    console.log("CLOSE MODAL");
    e.stopPropagation();
    setShow(false);
    console.log(show);
  };
  //-------------------------------------------

  useEffect(() => {
    getContests(token, userId,0, navigate).then((response) => {
      setContests(response);
    });
  }, []);

  function goToContestPage(contestId) {
    console.log(contestId);
    navigate(`/contest-page/${contestId}/${true}`, { replace: true });
  }

  return (
    <>    <ToastContainer />

    <div className="projectSmallPageButtonRight" onClick={handleShow}>
      <Tooltip title="apply project">
        <div className="centeredButtonIcon">
          <MdOutlineInput />{" "}
        </div>
      </Tooltip>

      {/* MODAL */}
      <div>
        <Modal
          contentClassName="modalBox"
          className="editSkillModal "
          show={show}
          size="lg"
          centered
          // onHide={handleClose}
        >
          <div className="editSkillModalTableTitle">ACTIVE CONTESTS</div>
          <div className="modalCloseButtonX">
            <MdClose onClick={handleClose} />
          </div>
          <div className="addNewSkillDiv">
            <div className="editResourceTableDiv">
              <table className="editSkillModalSuggestedTable">
                <tbody>
                  <tr>
                    <th colSpan={2}>SELECT CONTEST TO APPLY:</th>
                  </tr>
                  {contests && contests.length > 0 ? (
                    contests.some((cont) => cont.state === "Open") ? (
                      contests.map((cont) =>
                        cont.state === "Open" ? (
                          <ApplyToContestRow
                            contestTitle={cont.title}
                            applyContest={() => goToContestPage(cont.contestId)}
                          />
                        ) : null
                      )
                    ) : (
                      "There aren't any OPEN contests at the moment."
                    )
                  ) : (
                    "There aren't any OPEN contests at the moment."
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </Modal>
      </div>
    </div>
    </>
  );
}

export default ApplyButton;

{
  /* <div className="projectApplyButtonDiv">
<table className="projectApplyButton">
  <tbody>
    <tr>
      <td className="projectApplyButtonTitleCell">APPLY PROJECT</td>
      <td className="projectApplyButtonIconCell">
        {" "}
        <MdInput />{" "}
      </td>
    </tr>
  </tbody>
</table>
</div> */
}
