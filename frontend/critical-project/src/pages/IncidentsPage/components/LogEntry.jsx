import React from "react";

function LogEntry(props) {
  return (
    <table className="logEntry">
      <tbody>
        <tr>
          <td className="logEntryTimeCell">
            <input type="datetime-local" value={props.time} disabled />
          </td>
          <td className="logEntryDescriptionCell">{props.text}</td>
          <td className="logEntryAuthorCell">by {props.author}</td>
        </tr>
      </tbody>
    </table>
  );
}

export default LogEntry;
