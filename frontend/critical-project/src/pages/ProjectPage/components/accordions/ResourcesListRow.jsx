import React from "react";

function ResourcesListRow(props) {

  return (
    <tr className="personalPageProjectsListRow">
      <td className="personalPageProjectTitleCell">{props.name}</td>
    </tr>
  );
}

export default ResourcesListRow;
