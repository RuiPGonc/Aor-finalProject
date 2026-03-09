import React from "react";
import { AiOutlinePlus } from "react-icons/ai";
import { Tooltip } from "@mui/material";
import { inviteUser } from "../../ProjectPage/actions/inviteUser";

function CreateProjectSearchBar() {
  return (
    <tr>
      <td className="createProjectSearchContainerCell" colSpan={3}>
        <div className="createProjectSearchContainer">
          <table className="editProjectModalSearchBox">
            <tbody>
              <tr>
                <td className="editProjectModalSearchInputCell">
                  <input
                    className="editProjectModalSearchInput"
                    type="text"
                    placeholder="Search user to invite..."
                    name="searchedUser"
                    // onChange={handleSearch}
                  />
                </td>
                <td className="editProjectModalSearchIconCell">
                  <Tooltip title="invite user">
                    <div>
                      <AiOutlinePlus onClick={inviteUser} />
                    </div>
                  </Tooltip>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </td>
    </tr>
  );
}

export default CreateProjectSearchBar;
