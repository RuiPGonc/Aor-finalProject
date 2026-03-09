import React from "react";
import { Tooltip } from "@mui/material";

function DeclineButtonMedium(props) {

  function declineApplication() {
    props.onClick()
  }

  return (
    <Tooltip title="decline project application">
      <div
        className="declineButtonMedium"
        onClick={declineApplication}
      >
        <input type="button" value="DECLINE" />
      </div>
    </Tooltip>
  );
}

export default DeclineButtonMedium;
