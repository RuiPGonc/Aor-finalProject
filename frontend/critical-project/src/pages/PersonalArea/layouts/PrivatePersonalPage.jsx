import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../../../stores/UserStore";
import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import ProfileImage from "../../../assets/profileImage.png";
import BackgroundImage from "../../../assets/bluredHomepage.png";
import { FaEnvelope, FaCircle } from "react-icons/fa";

function PrivatePersonalPage({name,surname,photo,sendMessage}) {
  const navigate = useNavigate();

  function goToChatBox() {
    sendMessage()
  }

  const backgroundImageStyle = {
    backgroundImage: `url(${BackgroundImage})`,
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat",
    backgroundPosition: "center",
  };

  return (
    <div id="personalPageGeneralContainer" style={backgroundImageStyle}>
      <Header pageName="PERSONAL PAGE" />
      <main id="personalPageMain">
        <div className="centeredPrivateHomepage">
        <div className="privatePageName">
            <h1>{name} {surname}</h1>
          </div>
          <div className="privatePageWarning">
            <h1>THIS USER'S PROFILE IS PRIVATE</h1>
          </div>
          <div className="privatePageProfilePicture">
           {photo? (<img
              src={photo}
              onError={(e) => {
                e.target.src = ProfileImage;
              }}
              className="profilePicture"
              alt="ProfilePicture"
            />)
            :
            ( <img src={ProfileImage} alt="userPicture" />)}
          </div>
          <div onClick={goToChatBox} className="privatePageMessage">
            <h1>send personal message</h1>
          </div>

        </div>
      </main>
      <Footer />
    </div>
  );
}

export default PrivatePersonalPage;
