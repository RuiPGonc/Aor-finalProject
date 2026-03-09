import React from "react";
import { Tooltip } from "@mui/material";

function AcceptButtonMedium(props) {

  function acceptApplication() {
    props.onClick()
  }

  return (
    <Tooltip title="accept project application">
      <div
        className="acceptButtonMedium"
        onClick={acceptApplication}
      >
        <input type="button" value="ACCEPT" />
      </div>
    </Tooltip>
  );
}

export default AcceptButtonMedium;
