import React from "react";
import { applyProject } from "../../actions/applyProject";

function ApplyToContestRow(props) {

  function applyProject(){
    props.applyContest();
  }

  return (
    <tr className="editSkillModalSuggestedTableRow">
      <td className="applyForContestNameCell">{props.contestTitle}</td>
      <td className="applyForContestIconCell" onClick={applyProject}>apply</td>
    </tr>
  );
}

export default ApplyToContestRow;
