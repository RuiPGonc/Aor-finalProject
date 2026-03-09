import React, { useEffect, useState, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useStore } from "../../stores/UserStore";
import BackButton from "../../components/BackButton";
import "./ProjectChatbox.css";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import ProfileImage from "../../assets/profileImage.png";
import ProjectChatboxContact from "./components/ProjectChatboxContact";
import MessageBox from "../Chatbox/Components/MessageBox";
import NewMessageForm_ProjBox from "../ProjectChatbox/components/NewMessageForm";
import {
  getMessagesToUser,
  getChatUsers,
} from "../Chatbox/actions/ChatBox_actions";
import { getProjectInfo } from "../ProjectPage/actions/actions";
import {
  getChatProjectMessages,
  sendMessagetoChat_Project,
} from "./actions/actions";
import UseWebSocketsMessageBox from "../../websocket/webSocketMessagesBox";
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../translations/index";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function ProjectChatbox() {
  const navigate = useNavigate();
  const userId = useStore((state) => state.userId);
  const token = useStore((state) => state.token);
  const profileComplete = useStore((state) => state.profileComplete);
  const locale = useStore((state) => state.language);

  const [allmessages, setAllMessages] = useState([]);
  const [usersList, setUsersList] = useState([]);
  const { projectId } = useParams();
  const [reload, setReload] = useState();

  const MessageWS = useStore((state) => state.messages);
  const setMessageEmpty = useStore((state) => state.setEmptyMessages);
  UseWebSocketsMessageBox(token);

  useEffect(() => {
    if (!userId && profileComplete === false) {
      navigate("/", { replace: true });
    }

    getProjectInfo(token, userId, projectId, navigate).then((response) => {
      setUsersList(response.memberInfo);
    });

    getChatProjectMessages(token, userId, projectId, navigate).then(
      (response) => {
        setAllMessages(response);
        console.log(response);
      }
    );
    setReload(false);
  }, [reload, MessageWS]);

  const messagesContainerRef = useRef(null);

  // carrega a caixa de mensagens 'scrolled down'
  useEffect(() => {
    const messagesContainer = messagesContainerRef.current;
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  }, [allmessages]);

  function sendMessage_toProject(message) {
    sendMessagetoChat_Project(token, userId, projectId, message.body, navigate);
    setReload(true);
    /*const msg={
  body:message.body,
  userIdOwner:3
}
const newList=[...allmessages,msg]
setAllMessages(newList)*/
  }
  function goToProfileUser(user) {
    navigate(`/personal-page/${user.userId}`, { replace: true });
  }
  function sendPrivateMessage(user) {
    console.log(user.userId);
    navigate(`/chatbox/${user.userId}`, { replace: true });
  }
  //todo:ter o nome na mensagem?
  return (
    <IntlProvider locale={locale} messages={languages[locale]}>
          <ToastContainer />

      <div id="chatboxGeneralContainer">
        <Header pageName={<FormattedMessage id="page_name-project-chatbox" />} />
        <BackButton route={`/project-page/${projectId}&`} />
        <main id="chatboxMain">
          <section className="chatBoxLeftContainer">
            <div className="chatBoxContactsBox">
              <div className="chatBoxContactsBoxTitle"><FormattedMessage id="gen_contacts" /></div>
              <div className="projectChatboxContactsWrapper">
                {usersList.map((user) =>
                  user.userId !== userId ? (
                    <ProjectChatboxContact
                      firstName={user.firstname}
                      lastName={user.lastName}
                      nickname={user.nickname}
                      photo={user.photoUrl}
                      sendPersonalMessage={() => sendPrivateMessage(user)}
                      seeUserProfile={() => goToProfileUser(user)}
                    />
                  ) : null
                )}
              </div>
            </div>
          </section>
          <section className="chatBoxRightContainer">
            <div className="chatBoxMessagesContainer">
              <div className="chatBoxMessagesBox" ref={messagesContainerRef}>
                {allmessages
                  ? allmessages.map((message) => (
                      <MessageBox
                        message={message.body}
                        photo={message.photoUrl}
                        userId={message.userIdOwner}
                        timer={message.timeMark}
                      />
                    ))
                  : ""}
              </div>
              <NewMessageForm_ProjBox
                onSend={(message) => sendMessage_toProject(message)}
              />
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </IntlProvider>
  );
}
export default ProjectChatbox;

{
  /* <div className="centeredChatbox"></div> */
}
