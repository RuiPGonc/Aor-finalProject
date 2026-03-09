import React, { useEffect, useState, useRef } from "react";
import Header from "../components/Header";

function Comunication_userInfo(props) {

    console.log(props.updateInfo);
return (
  <>
    <Header updateInfo={props.updateInfo} />
  </>
);
}
export default Comunication_userInfo;
