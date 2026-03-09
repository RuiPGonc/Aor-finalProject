import React from "react";

function InfoBalloon(props) {
    return(
        <div className="balloon">
        {" "}
        <span>{props.info}</span>{" "}
      </div>
    )
}

export default InfoBalloon;