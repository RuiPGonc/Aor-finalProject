import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useStore } from "../../stores/UserStore";
import "./PersonalPage.css";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import SkillsBox from "./components/SkillsBox";
import InterestsBox from "./components/InterestsBox";
import PersonalInfoBox from "./components/PersonalInfoBox";
import ProjectsList from "./components/ProjectsList";
import ProfileImage from "../../assets/profileImage.png";
import { FaEnvelope, FaCircle } from "react-icons/fa";
import { getUserInfo } from "../../components/Actions/actions";
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../translations/index";
import PrivatePersonalPage from "./layouts/PrivatePersonalPage";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function PersonalPage() {
  const navigate = useNavigate();
  const userId = useStore((state) => state.userId);
  const token = useStore((state) => state.token);
  const profileComplete = useStore((state) => state.profileComplete);
  const [firstName, setFirstName] = useState();
  const [lastName, setLastname] = useState();
  const [photo, setPhoto] = useState();
  const [bio, setBio] = useState();
  const [nickname, setNickname] = useState();
  const [workplace, setWorkPlace] = useState();
  const [visibility, setVisibility] = useState();
  const [reload, setReload] = useState();
  const locale = useStore((state) => state.language);

  const { page_userId } = useParams();

  function cleanInfo() {
    setFirstName("");
    setLastname("");
    setPhoto("");
    setBio("");
    setNickname("");
    setWorkPlace("");
  }

  useEffect(() => {
    if (!userId && profileComplete === false) {
      navigate("/", { replace: true });
    } else {
      //  cleanInfo()
      getUserInfo(token, userId, page_userId, navigate).then((response) => {
        setFirstName(response.firstName);
        setLastname(response.lastName);
        setWorkPlace(response.workPlace);
        setVisibility(response.profile_visibility);
        if (response.photoUrl != null) {
          setPhoto(response.photoUrl);
        }
        if (response.biography != null) {
          setBio(response.biography);
        }
        if (response.nickname != null) {
          setNickname(response.nickname);
        }
        console.log(response);
        console.log(typeof page_userId);
        console.log(typeof userId);
        console.log(parseInt(page_userId, 10) !== userId);
      });
    }
    setReload(false);
  }, [reload, visibility]);

  const handleModalClose = () => {
    setReload(true);
    window.location.reload(true);
  };

  function goToChatBox() {
   navigate("/chatbox", { replace: true });
  }
  function goToChatBox_withUser() {
    navigate(`/chatbox/${page_userId}`, { replace: true });
  }
  return (
    <IntlProvider locale={locale} messages={languages[locale]}>
      <>
      <ToastContainer />
        {(visibility || parseInt(page_userId, 10) === userId) && (
          <div id="personalPageGeneralContainer">
            <Header pageName={<FormattedMessage id="page_name-personal" />} />
            <main id="personalPageMain">
              <section className="personalPageLeftContainer">
                <PersonalInfoBox
                  photo={photo}
                  name={firstName}
                  surname={lastName}
                  visibility={visibility}
                  nickname={nickname}
                  workplace={workplace}
                  bio={bio}
                  onModalClose={handleModalClose}
                  page_userId={page_userId}
                />
                {/* caso o user seja o próprio tem ligação à sua chatbox */}
                {parseInt(page_userId, 10) === userId ? (
                  <div className="chatboxButton" onClick={goToChatBox}>
                    <table className="chatboxButtonTable">
                      <tbody>
                        <tr>
                          <td className="chatboxButtonTitleCell">
                            <FormattedMessage id="personal_page-chatbox" />
                          </td>
                          <td className="chatboxButtonIconCell">
                            <div className="messageIconDiv">
                             
                              {/* <FaCircle className="messageAlertIcon" /> */}
                             
                              <FaEnvelope
                                className="messageIcon"
                                id="Chat_btn"
                              />
                            </div>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="chatboxButton" onClick={goToChatBox_withUser}>
                    {/* caso o userId!=pageId é direcionado para a sua chatbox, numa conversa com o user da página */}
                    <table className="chatboxButtonTable">
                      <tbody>
                        <tr>
                          <td className="otherChatboxButtonTitleCell">
                            <FormattedMessage id="personal_page-send" />{" "}
                            {" " + firstName + " " + lastName}
                          </td>
                          <td className="otherChatboxButtonIconCell">
                            <div className="messageIconDiv">
                              <FaEnvelope
                                className="messageIcon"
                                id="Chat_btn"
                              />
                            </div>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
              <section className="chatBoxRightContainer">
                <SkillsBox
                  page_userId={page_userId}
                  reload_father={() => setReload(true)}
                />
                <InterestsBox
                  page_userId={page_userId}
                  reload_father={() => setReload(true)}
                />
                <ProjectsList page_userId={page_userId} />
              </section>
            </main>
            <Footer />
          </div>
        )}
        {!visibility && parseInt(page_userId, 10) !== userId && (
          <PrivatePersonalPage
            name={firstName}
            surname={lastName}
            photo={photo}
            sendMessage={goToChatBox_withUser}
          />
        )}
      </>
    </IntlProvider>
  );
}
export default PersonalPage;
