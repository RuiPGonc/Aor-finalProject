import React from "react";
import { FaCircle } from "react-icons/fa";
import ProfileImage from "../../../assets/profileImage.png";

function ContactBox(props) {
  const sendPrivateMessage = () => {
    props.onClick();
  };

  const seeUser_Profile=()=>{
    props.seeUserProfile();
  }

  return (
    <div className="projectChatboxContact">
      <table
        className="contactTable"
        id="higlightedContact"
        onClick={sendPrivateMessage}
        style={{ cursor: "pointer" }}
      >
        <tbody>
          <tr>
            <td className="contactImageCell" rowSpan={2}>
              {" "}
              <img
                className="contactImage"
                src={props.photo ? props.photo : ProfileImage}
                onError={(e) => {
                  e.target.src = ProfileImage;
                }}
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
      </div>
    </div>
  );
}

export default ContactBox;
