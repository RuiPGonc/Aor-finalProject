import React from "react";

function TeamMemberML(props) {
    return(
        <div className="projectInfoBoxTeamMemberML">
        <img src={props.photo} alt="teamMember" />
        <div className="teamMemberOptions">
            <p className="teamMemberOptionsName">{props.firstName} {props.lastName}</p>
            <p className="teamMemberOptionsRole">{props.role}</p>
        </div>
      </div>
    )
}
export default TeamMemberML;