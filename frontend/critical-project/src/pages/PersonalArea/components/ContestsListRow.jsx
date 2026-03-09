import React from "react";
import { TiDocumentText } from "react-icons/ti";
import { BsFileText } from "react-icons/bs";
import Tooltip from "@mui/material/Tooltip";


function ContestListRow(props) {

  const startingDate = new Date(props.startingDate);
  const endingDate = new Date(props.endingDate);

  const clickSeeProj = () => {
    props.onClick();
  };

  return (
    <tr className="contestListRow">
      <td className="contestRowTitleCell">{props.title}</td>
      <Tooltip title="starting date">
      <td className="contestRowDateCells"><span>Starts: </span> {startingDate.toLocaleDateString()}</td>
      </Tooltip>
      <Tooltip title="ending date">
      <td className="contestRowDateCells"><span>Ends: </span> {endingDate.toLocaleDateString()}</td>
      </Tooltip>
      <Tooltip title="state">
        <td className="contestRowStateCell">{props.state}</td>
      </Tooltip>

      <td className="contestRowIconCell" onClick={clickSeeProj}>
        <Tooltip title="contest details">
          <div>
            <BsFileText />
          </div>
        </Tooltip>
      </td>
    </tr>
  );
}

export default ContestListRow;
