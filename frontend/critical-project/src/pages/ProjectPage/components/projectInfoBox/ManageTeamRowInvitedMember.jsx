import React from "react";
import { AiOutlineMinus } from "react-icons/ai";
import { cancelInvitation } from "../../actions/Proposal_Invitation_Members";
import { Tooltip } from "@mui/material";
import ProfileImage from "../../../../assets/profileImage.png";


function ManageTeamRowInvitedMember(props) {

  const cancelInvitation=()=>{
    props.onClick();
  }

  return (
    <table className="editProjectModalTeamUser">
      <tbody>
        <tr>
          <td className="editProjectModalTeamUserImageCell">
            <img src={props.photo} alt="userPhoto"
             onError={(e) => {
              e.target.src = ProfileImage;
            }} />
          </td>
          <td className="editProjectModalTeamUserNameCell">
            {props.firstName} {props.lastName}
          </td>
          <td className="editProjectModalTeamUserRoleCell"></td>
          <td className="editProjectModalTeamUserIconCell"></td>
          <td className="editProjectModalTeamUserInvitationCell">
            <button className="editProjectModalInvited">invited</button>
          </td>
          <td className="editProjectModalTeamUserIconCell">
            <Tooltip title="cancel invitation">
            <div>
              <AiOutlineMinus onClick={cancelInvitation} />
            </div>
            </Tooltip>
          </td>
        </tr>
      </tbody>
    </table>
  );
}

export default ManageTeamRowInvitedMember;
