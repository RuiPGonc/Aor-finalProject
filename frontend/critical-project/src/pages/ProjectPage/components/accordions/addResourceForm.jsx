import React, { useEffect, useState } from "react";
import { Tooltip } from "@mui/material";
import { AiOutlinePlus } from "react-icons/ai";
import { addProjectResource } from "../../actions/addProjectResource";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function AddResourceForm({ onResourceAdded }) {
  const [inputs, setInputs] = useState({});
  const handleChange = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setInputs((values) => ({ ...values, [name]: value }));
  };
  useEffect(() => {}, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    console.log(inputs.newResource);
    if (!inputs.newResource) {
      toast.info("Write some resource, please.", {
        position: toast.POSITION.TOP_LEFT,
        className: "toast-message",
        hideProgressBar: true,
        autoClose: 3000,
      });
    } else {
      onResourceAdded(inputs.newResource);
      // addProjectResource(inputs);
      setInputs("");
    }
  };

  return (
    <>    <ToastContainer />
    <form>
      <div className="editResourceInputDiv">
        <table className="editSkillInputTable">
          <tbody>
            <tr className="editSkillModalInputTableRow">
              <td className="addResourceModalInputNameCell">
                <input
                  className="editSkillsModalNewSkillInnerInput"
                  type="text"
                  placeholder="Enter new resource"
                  value={inputs.newResource || ""}
                  name="newResource"
                  onChange={handleChange}
                  required
                />
              </td>
              <td className="editSkillModalInputIconCell">
                {" "}
                <Tooltip title="add new project resource">
                  <div className="editSkillsModalSuggestedIcon">
                    <AiOutlinePlus onClick={handleSubmit} />
                  </div>
                </Tooltip>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </form>
    </>

  );
}

export default AddResourceForm;
