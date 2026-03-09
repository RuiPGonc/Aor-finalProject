import React from "react";
import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import PersonalAreaBox from "../components/PersonalAreaBox";
import ContestAreaBox from "../components/ContestAreaBox";
import ProjectAreaBoxUndivised from "../components/ProjectAreaBoxUndivised";

function ContestManagerLayout({userId}) {
  return (
    <div id="homeGeneralContainer">
      <Header pageName="Homepage" />
      <main id="homeMain">
        <div className="splitInThree splitInThreeLeft">
          <PersonalAreaBox userId={userId} />
        </div>
        <div className="splitInThree splitInThreeMiddle">
          <ProjectAreaBoxUndivised />
        </div>
        <div className="splitInThree splitInThreeRight">
          <ContestAreaBox />
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default ContestManagerLayout;
