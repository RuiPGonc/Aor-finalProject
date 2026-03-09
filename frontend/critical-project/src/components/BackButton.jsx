import React from "react";
import "./BackButton.css";
import { IoIosArrowBack } from "react-icons/io";
import { Navigate, useNavigate } from "react-router-dom";

function BackButton(props){
    const navigate = useNavigate();

    function handleClick() {
        navigate(props.route, { replace: true });
    }

    return(
        <div className="backButtonDiv">
            <h6 className="backButton" onClick={handleClick}><IoIosArrowBack />back</h6>
        </div>
    )
}

export default BackButton;