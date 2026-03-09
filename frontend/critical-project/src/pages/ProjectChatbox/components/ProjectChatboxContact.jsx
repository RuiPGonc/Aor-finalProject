import React from "react";
import { FaCircle } from "react-icons/fa";
//import { sendPrivateMessage } from "../actions/sendPersonalMessage";

function ProjectChatboxContact(props) {

  const sendPrivate_Message=()=>{
    props.sendPersonalMessage();
  }


  const seeUser_Profile=()=>{
    props.seeUserProfile();
  }

  return (
    <div className="projectChatboxContact">
      <table className="projectChatboxContactTable" id="higlightedContact">
        <tbody>
          <tr>
            <td className="contactImageCell" rowSpan={2}>
              {" "}
              <img
                className="contactImage"
                src={props.photo}
                alt="contact photo"
              ></img>
            </td>
            <td className="contactNameCell">
              {props.firstName} {props.lastName}
            </td>
            <td className="contactAlertIconCell">
              {/* <div id="unreadIconDiv">
                <FaCircle />
              </div> */}
            </td>
          </tr>
          <tr>
            <td className="contactNicknameCell">{props.nickname}</td>
            <td className="contactAlertIconCell"></td>
          </tr>
        </tbody>
      </table>
      <div className="projectChatboxContactOptions">
        <p className="projectChatboxContactLink" onClick={seeUser_Profile}>
          visit personal page
        </p>
        <p className="projectChatboxContactLink" onClick={sendPrivate_Message} >send private message</p>
      </div>
    </div>
  );
}

export default ProjectChatboxContact;
