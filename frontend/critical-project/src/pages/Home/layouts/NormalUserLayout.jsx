import React from "react";
import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import PersonalAreaBox from "../components/PersonalAreaBox";
import ProjectAreaBox from "../components/ProjectAreaBox";
import ContestAreaBox from "../components/ContestAreaBox";
import ContestAreaBoxUndivised from "../components/ContestAreaBoxUndivised";

function NormalUserLayout({userId}) {
  return (
    <div id="homeGeneralContainer">
      <Header pageName="Homepage" />
      <main id="homeMain">
        <div className="splitInThree splitInThreeLeft">
          <PersonalAreaBox userId={userId}/>
        </div>
        <div className="splitInThree splitInThreeMiddle">
          <ProjectAreaBox />
        </div>
        <div className="splitInThree splitInThreeRight">
          <ContestAreaBoxUndivised />
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default NormalUserLayout;
