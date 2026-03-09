import React from "react";
import { AiOutlineMinus, AiOutlineSwap } from "react-icons/ai";
import { Tooltip } from "@mui/material";
import { changeTeamMemberRole } from "../../actions/changeTeamMemberRole";
import { useStore } from "../../../../stores/UserStore";
import { removeTeamMember } from "../../actions/removeTeamMember";
import ProfileImage from "../../../../assets/profileImage.png"



function ManageTeamRowEffectiveMember(props) {
  const userIdStore = useStore((state) => state.userId);

const changeTeamMemberRole=()=>{
props.changeRoleMember();
}
const removeTeamMember=()=>{
props.removeMember();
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
          <td className="editProjectModalTeamUserRoleCell">{props.role}</td>
          <td className="editProjectModalTeamUserIconCell">
            <Tooltip title="change user role">
              <div>
              {props.userId !== userIdStore &&  <AiOutlineSwap onClick={changeTeamMemberRole} />}
              </div>
            </Tooltip>
          </td>
          <td className="editProjectModalTeamUserInvitationCell"></td>
          <td className="editProjectModalTeamUserIconCell">
            <Tooltip title="remove user from project">
            <div>
            {props.userId !== userIdStore &&  <AiOutlineMinus onClick={removeTeamMember} />}
            </div>
            </Tooltip>
          </td>
        </tr>
      </tbody>
    </table>
  );
}

export default ManageTeamRowEffectiveMember;
