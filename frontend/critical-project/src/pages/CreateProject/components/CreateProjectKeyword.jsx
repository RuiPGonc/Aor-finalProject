import React from "react";

function CreateProjectKeyword(props) {

  return (
    <table className="showTaskOptionsTable">
      <tbody>
        <tr>
          <td className="createProjectKeywordOptionCell">{props.keyword}</td>
        </tr>
      </tbody>
    </table>
  );
}

export default CreateProjectKeyword;