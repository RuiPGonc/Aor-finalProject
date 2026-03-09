import React, { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../stores/UserStore";
import { IntlProvider, FormattedMessage } from "react-intl";
import "./Header.css";
import Tooltip from "@mui/material/Tooltip";
import CriticalIconSmall from "../assets/logo-square-small-grey.png";
import ProfileImage from "../assets/profileImage.png";
import {
  FaPowerOff,
  FaCheck,
  FaCheckDouble,
  FaRegTimesCircle,
  FaTimesCircle,
} from "react-icons/fa";
import { MdHomeFilled, MdSouth } from "react-icons/md";
import { IoNotificationsSharp } from "react-icons/io5";
import { backendLogout } from "../pages/Logout/actions";
import { getUserInfo } from "./Actions/actions";
import Accordion from "react-bootstrap/Accordion";
import AlertWithButtons from "./AlertWithButtons";
import AlertWithoutButtons from "./AlertWithoutButtons";
import { getUserNotifs, readNotifs } from "./Actions/actions";
import UseWebSockets from "../websocket/webSocketClient";
import languages from "../translations/index";
import cleanStorage from "../stores/cleanStore"
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Header(props) {
  const navigate = useNavigate();
  const userId = useStore((state) => state.userId);
  const token = useStore((state) => state.token);
  const profileComplete = useStore((state) => state.profileComplete);
  const [firstName, setFirstName] = useState();
  const [lastName, setLastname] = useState();
  const [photo, setPhoto] = useState();
  const [open, setOpen] = React.useState(false);
  const [notifications, setNotifications] = useState([]);
  const [notifToRead, setNotifToRead] = useState();
  const [reload, setReload] = useState();
  const[userSelected,setUserSelected]=useState()
  const[updateInfo,setUpdateInfo]=useState()

  const [locale, setLocale] = useState("en");
  const language = useStore((state) => state.language);

  const updateLanguage = useStore((state) => state.updateLanguage);

  const notificationsWS = useStore((state) => state.notifications);
  const setNotificationsEmpty = useStore(
    (state) => state.setNotificationsEmpty
  );
  UseWebSockets(token);


  useEffect(() => {
    console.log("update info ******************")
setUpdateInfo(true)
  },[props.updateInfo])
  
  useEffect(() => {
    console.log(props.userSelected)
    setUserSelected(props.userSelected)
  },[props.userSelected])

  useEffect(() => {
    if (!userId && profileComplete === false) {
      navigate("/", { replace: true });
    } else {
      getUserInfo(token, userId, userId, navigate).then((response) => {
        setFirstName(response.firstName);
        setLastname(response.lastName);
        if (response.photoUrl != null) {
          setPhoto(response.photoUrl);
        }
      });

      getUserNotifs(token, userId, userId, navigate).then((response) => {
        console.log(response);
        const notif_formated = response.map((notif) => {
          const time_Mark = Number(notif.timeMark);
          //todo: verificar as notificações que vem do userSelected e marca-las como lidas
//--------------------------------------------------------
          let messageRead=notif.read;
          const regex = /user n\.(\d+)/;
          const match = notif.title.match(regex);
          //props.userSelected
          if (match) {
            const userID_Message = parseInt(match[1]);
            console.log("xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx");
            console.log(userID_Message)
            console.log(userSelected)
            if(userID_Message===userSelected){
              messageRead=true;
            }

          }
//-------------------------------------------------------
          return {
            timeMark: time_Mark,
            id: notif.id,
            title: notif.title,
            body: notif.body,
            seen: messageRead,
            response: notif.response,
          };
        });

        const unseenNotifCount = notif_formated.filter(
          (notif) => !notif.seen
        ).length;
        setNotifToRead(unseenNotifCount);

        //ordear o array por data
        setNotifications(
          notif_formated.sort((a, b) => b.timeMark - a.timeMark)
        );
      });
    }
    setReload(false);
    setUpdateInfo(false)
  }, [reload, notificationsWS, locale,updateInfo]);

  //** mostrar / esconder a lista de alertas */
  const handleOpen = () => {
    // getAllAlerts();
    setOpen(!open);
  };

  //** oculta o check icon */
  const showCheckIcon = (alert) => {
    if (alert.seen === true) {
      return "none";
    }
  };

  //** oculta o indicador de mensagens não lidas*/
  const showAlertNumber = (length) => {
    if (length === 0) {
      return "none";
    }
  };

  const logout = () => {
    backendLogout(token);
    cleanStorage()
    navigate("/", { replace: true });
  };

  const goToHomepage = () => {
    navigate("/home", { replace: true });
  };

  const goToPersonalPage = () => {
    navigate(`/personal-page/${userId}`, { replace: true });
    setReload(true);
  };

  function markasRead(notif) {
    if (typeof notif === "undefined") {
      readNotifs(token, userId, 0, navigate);
      setReload(true);
    } else {
      console.log(notif.id);
      if (notif.seen === false) {
        readNotifs(token, userId, notif.id, navigate);
        setReload(true);
      }
    }
  }

  const handleSelect = (event) => {
    setLocale(event.target.value);
    const lang = event.target.value;
    updateLanguage(lang);
  };

  return (
    <IntlProvider locale={locale} messages={languages[locale]}>
          <ToastContainer />

      <header className="fullNav">
        <nav className="topnav">
          <Tooltip title="criticalsoftware.com">
            <a
              href="https://criticalsoftware.com/pt"
              className="headerCriticalIcon"
            >
              <img src={CriticalIconSmall} alt="CriticalIcon" />
            </a>
          </Tooltip>
          <h5 id="pageName">{props.pageName}</h5>
          <Tooltip title="logout">
            <div className="headerIcon logoutButton" onClick={logout}>
              <FaPowerOff />
            </div>
          </Tooltip>

          {/* -------------------Idioma---------------------------------------- */}
          <select onChange={handleSelect} defaultValue={language}>
            {["pt", "en"].map((l) => (
              <option key={l}>{l}</option>
            ))}
          </select>
          <Tooltip title="homepage">
            <div className="headerIcon homeButton" onClick={goToHomepage}>
              <MdHomeFilled />
            </div>
          </Tooltip>
          <div className="headerIcon alertIcon" onClick={handleOpen}>
            {/* -------------------Notificações---------------------------------------- */}

            <IoNotificationsSharp />
            {notifToRead ? (
              <div className="alertNumberDiv">
                <h5 className="alertNumber">{notifToRead}</h5>
              </div>
            ) : (
              ""
            )}
          </div>
          {open ? (
            <table className="alertBox">
              <tbody>
                <tr className="alertRow">
                  <td className="alertCell"></td>
                  <td className="iconCell">
                    <Tooltip title="mark all as read">
                      <div className="checkIconDiv">
                        <FaCheckDouble
                          id="checkAlertItem"
                          onClick={() => markasRead()}
                        />
                      </div>
                    </Tooltip>
                  </td>
                </tr>
                {notifications.map((alert) =>
                  alert.title.substring(0, 21) === "Invitation to Project" ? (
                    <AlertWithButtons
                      alert={alert}
                      read={() => markasRead(alert)}
                    />
                  ) : (
                    <AlertWithoutButtons
                      alert={alert}
                      read={() => markasRead(alert)}
                    />
                  )
                )}
              </tbody>
            </table>
          ) : null}

          {/* -------------------Notificações---------------------------------------- */}
          { updateInfo || <Tooltip
            title={<FormattedMessage id="header_route-to-personal-page" />}
          >
            <div
              className="headerIcon profilePictureBox"
              onClick={goToPersonalPage}
            >
              <img
                src={photo}
                onError={(e) => {
                  e.target.src = ProfileImage;
                }}
                className="profilePicture"
                alt="ProfilePicture"
              />
            </div>
          </Tooltip>}
          <h4 id="utilizadorAtivo">
            {firstName} {lastName}
          </h4>
        </nav>
      </header>
    </IntlProvider>
  );
}

export default Header;
