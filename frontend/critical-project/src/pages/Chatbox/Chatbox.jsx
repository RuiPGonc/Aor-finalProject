import React, { useEffect, useState, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useStore } from "../../stores/UserStore";
import BackButton from "../../components/BackButton";
import "./Chatbox.css";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import ProfileImage from "../../assets/profileImage.png";
import ContactBox from "./Components/ContactBox";
import MessageBox from "./Components/MessageBox";
import NewMessageForm from "./Components/NewMessageForm";
import { getMessagesWithUser, getChatUsers } from "./actions/ChatBox_actions";
import UseWebSocketsMessageBox from "../../websocket/webSocketMessagesBox";
import { IntlProvider, FormattedMessage } from "react-intl";
import languages from "../../translations/index";
import Comunication_userSelected from "../../components/Intermed_userSelected";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Chatbox() {
  const navigate = useNavigate();
  const userId = useStore((state) => state.userId);
  const token = useStore((state) => state.token);
  const profileComplete = useStore((state) => state.profileComplete);
  const locale = useStore((state) => state.language);

  const [messages, setMessages] = useState([]);
  const [usersList, setUsersList] = useState([]);
  const [selectedUser, setSelectedUser] = useState([]);
  const [search, setSearch] = useState("");
  const { userId_chat } = useParams();
  const messagesContainerRef = useRef(null);
  const [userId__to, setUserId__to] = useState();

  const MessageWS = useStore((state) => state.messages);
  const setMessageEmpty = useStore((state) => state.setEmptyMessages);
  UseWebSocketsMessageBox(token);

  useEffect(() => {
    if (!userId && profileComplete === false) {
      navigate("/", { replace: true });
    }
    console.log("WEBSOCKET");
    console.log(MessageWS);

    getChatUsers(token, userId, navigate).then((response) => {
      setUsersList(response);
    });
    if (typeof userId_chat !== "undefined") {
      selectUser(userId_chat);
    }
  }, []);

  useEffect(() => {
    const messagesContainer = messagesContainerRef.current;
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  }, [messages])

  function selectUser(userId_To) {
    if (typeof userId_To !== "undefined") {
      let contactsBoxes = document.querySelectorAll(".contactTableOuterDiv");
      contactsBoxes.forEach((box) => {
        box.classList.remove("contactTableOuterDivHighlight");
        document
          .getElementById("contactTableOuterDiv" + userId_To)
          .classList.add("contactTableOuterDivHighlight");
      });

      setSelectedUser(userId_To);
      getMessagesWithUser(token, userId, userId_To, navigate).then(
        (response) => {
          setMessages(response);
          console.log(response);
        }
      );
    }
  }

  useEffect(() => {
    console.log(userId__to);
    console.log(MessageWS);
    selectUser(userId__to);
  }, [MessageWS]);
  

  function handleReload(userId_) {
    console.log(userId_);
    setUserId__to(userId_);
    selectUser(userId_);
  }

  function goToProfileUser(user) {
    navigate(`/personal-page/${user.userId}`, { replace: true });
  }

  const handleSearch = (event) => {
    setSearch(event.target.value);
  };

  const filteredUsers = usersList.filter((user) => {
    const fullName = `${user.firstName || ""} ${
      user.lastName || ""
    }`.toLowerCase();
    const nickname = user.nickname || "";

    return (
      fullName.includes(search.toLowerCase()) ||
      nickname.includes(search.toLowerCase())
    );
  });

  return (
    <IntlProvider locale={locale} messages={languages[locale]}>
          <ToastContainer />

       {/* comunicação para o componente intermédio do user selected */}
       {selectedUser && (
        <Comunication_userSelected userSelected={selectedUser} />
      )}


      <div id="chatboxGeneralContainer">
        <Header
          pageName={<FormattedMessage id="page_name-personal-chatbox" />}
        />
        <BackButton route={`/personal-page/${userId}`} />
        <main id="chatboxMain">
          <section className="chatBoxLeftContainer">
            <div className="chatBoxContactsBox">
              <div className="chatBoxContactsBoxTitle">
                <FormattedMessage id="gen_contacts" />
              </div>
              <input
                className="searchBar"
                type="text"
                placeholder="Search..."
                value={search}
                onChange={handleSearch}
              />

              <div className="contactsWrapper">
                {filteredUsers.map((user) => {
                  if (user.userId !== userId) {
                    return (
                      <div
                        className="contactTableOuterDiv"
                        id={"contactTableOuterDiv" + user.userId}
                      >
                        <ContactBox
                          firstName={user.firstName}
                          lastName={user.lastName}
                          nickname={user.nickname}
                          photo={user.photoUrl}
                          onClick={() => selectUser(user.userId)}
                          seeUserProfile={() => goToProfileUser(user)}
                        />
                      </div>
                    );
                  }
                  return null;
                })}
              </div>
            </div>
          </section>
          <section className="chatBoxRightContainer">
            <div className="chatBoxMessagesContainer">
              <div className="chatBoxMessagesBox" ref={messagesContainerRef}>
                {messages.map((msg) => (
                  <MessageBox
                    message={msg.body}
                    photo={msg.photoUrl}
                    userId={msg.userIdOwner}
                    timer={msg.timeMark}
                  />
                ))}
              </div>
              <NewMessageForm
                userId_to={selectedUser}
                onMessageSent={(userId_To) => handleReload(userId_To)}
              />
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </IntlProvider>
  );
}
export default Chatbox;

{
  /* <div className="centeredChatbox"></div> */
}
