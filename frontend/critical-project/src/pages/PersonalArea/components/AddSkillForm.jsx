import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../../../stores/UserStore";

import { Tooltip } from "@mui/material";
import { AiOutlinePlus } from "react-icons/ai";
import { addSkill } from "../actions/Skills";
import { addProjSkill } from "../../ProjectPage/actions/applyProject";

function AddSkillForm({ category, onSkillAdded, projectId }) {
  const [inputs, setInputs] = useState({});
  const [reload, setReload] = useState();
  const token = useStore((state) => state.token);
  const userId = useStore((state) => state.userId);
  const navigate = useNavigate();

  useEffect(() => {
    setReload(false);
  }, [reload]);

  const handleChange = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setInputs((values) => ({ ...values, [name]: value }));
  };

  const addNewSkill_ = () => {
    if (typeof category === "undefined") {
      toast.warning("You must select one category before creating a new skill.", {
        position: toast.POSITION.TOP_LEFT,
        className: "toast-message",
        hideProgressBar: true,
        autoClose: 3000,
      });
    } else {
      const newSkill = {
        skillName: inputs.newSkill,
        categoryname: category,
      };

      console.log(userId);
      console.log(projectId);
      if (projectId !== 0 && typeof projectId !== "undefined") {
        addProjSkill(token, userId, projectId, newSkill, navigate);
      } else {
        addSkill(token, userId, newSkill, navigate);
      }
      setInputs("");
      //setReload(true)
      onSkillAdded();
    }
  };

  return (
    <form>
      <ToastContainer />
      <div className="editSkillInputDiv">
        <table className="editSkillInputTable">
          <tbody>
            <tr className="editSkillModalInputTableRow">
              <td className="editSkillModalInputNameCell">
                <input
                  className="editSkillsModalNewSkillInnerInput"
                  type="text"
                  placeholder="Enter new skill"
                  name="newSkill"
                  value={inputs.newSkill || ""}
                  onChange={handleChange}
                />
              </td>
              <td
                className="editSkillModalInputIconCell"
                onClick={addNewSkill_}
              >
                {" "}
                <Tooltip title="add new skill">
                  <div className="editSkillsModalSuggestedIcon">
                    <AiOutlinePlus />
                  </div>
                </Tooltip>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </form>
  );
}

export default AddSkillForm;
