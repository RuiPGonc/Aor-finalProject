import React, { useEffect, useState, useRef } from "react";
import Header from "../components/Header";

function Comunication_userSelected(props) {
  console.log(props.userSelected);

return (
  <>
    <Header userSelected={props.userSelected} />
  </>
);
}
export default Comunication_userSelected;
