// import React from "react";

// function EmptyTeamMember(props) {
//   return (
//     <div className="projectInfoBoxTeamMemberML">
//       <div className="emptyTeamMember">
//         <img src={props.photo} alt="teamMember" />
//       </div>
//     </div>
//   );
// }
// export default EmptyTeamMember;


import React from "react";

function EmptyTeamMember(props) {
  return (
    <div className="projectInfoBoxTeamMember">
      <div className="emptyTeamMember">
    <img src={props.photo} 
      alt="teamMember" />
      </div>

    <div className="teamMemberOptions">
        <p className="emptyTeamMemberOption">vacant</p>
        <p className="teamMemberOptionsRole">still unoccupied</p>
    </div>
  </div>
  );
}
export default EmptyTeamMember;