import React from "react";
import ProfileImage from "../../../../assets/profileImage.png";
import { useNavigate } from "react-router-dom";

function TeamMember({ photo, firstName, lastName, role, user_id }) {
  const navigate = useNavigate();

  function goToUserPage() {
    navigate(`/personal-page/${user_id}`, { replace: true });
  }
  return (
    <div className="projectInfoBoxTeamMember">
      <div className="teamMemberPictureDiv">
        <img
          src={photo ? photo : ProfileImage}
          onError={(e) => {
            e.target.src = ProfileImage;
          }}
          alt="teamMember"
        />
      </div>

      <div className="teamMemberOptions" onClick={goToUserPage}>
        <p className="teamMemberOptionsName">
          {firstName} {lastName}
        </p>
        <p className="teamMemberOptionsRole">{role}</p>
      </div>
    </div>
  );
}
export default TeamMember;
