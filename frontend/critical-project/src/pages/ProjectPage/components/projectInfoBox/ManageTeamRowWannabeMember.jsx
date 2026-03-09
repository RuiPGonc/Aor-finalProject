import React from "react";
import { acceptWannabeMember } from "../../actions/acceptWannabeMember";
import { declineWannabeMember } from "../../actions/declineWannabeMember";
import ProfileImage from "../../../../assets/profileImage.png";


function ManageTeamRowWannabeMember(props) {

const answerProposal=(response)=>{
  props.onClick(response);
}

  return (
    <table className="editProjectModalTeamUser">
      <tbody>
        <tr>
          <td className="editProjectModalTeamUserImageCell">
            <img src={props.photo} alt="userPhoto"
            onError={(e) => {
              e.target.src = ProfileImage;
            }}  />
          </td>
          <td className="editProjectModalTeamUserNameCell">{props.firstName} {props.lastName}</td>
          <td className="editProjectModalTeamUserRoleCell"></td>
          <td className="editProjectModalTeamUserIconCell"></td>
          <td className="editProjectModalTeamUserInvitationCell">
            <div id="acceptDeclineButtonGroup">
              <input type="button" className="editProjectModalAcceptButton" onClick={()=>answerProposal(true)} value="accept" />
              <input type="button" className="editProjectModalDeclineButton" onClick={()=>answerProposal(false)} value="decline" />
            </div>
          </td>
          <td className="editProjectModalTeamUserIconCell"></td>
        </tr>
      </tbody>
    </table>
  );
}

export default ManageTeamRowWannabeMember;
