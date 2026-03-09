import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../../../stores/UserStore";

import ProfileImage from "../../../assets/profileImage.png";

function MessageBox(props) {
  const userId_Store = useStore((state) => state.userId);

  //** define lado do balão de mensagem */
  const setBubbleSide = (userId) => {
    if (userId === userId_Store) {
      return "right";
    } else {
      return "left";
    }
  };
  //** define cor do balão de mensagem */
  const setBubbleColor = (userId) => {
    if (userId === userId_Store) {
      return "#AECCF2";
    } else {
      return "white";
    }
  };

  return (
    <div className="chatBoxMessageDiv">
      <table
        className="chatBoxMessageTable"
        style={{
          float: setBubbleSide(props.userId),
          backgroundColor: setBubbleColor(props.userId),
        }}
      >
        <tbody>
          <tr>
            <td className="chatBoxMessageImageCell">
              {" "}
              <img
                className="chatBoxMessageImage"
                src={props.photo ? props.photo : ProfileImage}
                onError={(e) => {
                  e.target.src = ProfileImage;
                }}
                alt="contactPhoto"
              ></img>
            </td>
            <td className="chatBoxMessageCell">{props.message}</td>
          </tr>
          <tr>
            <td></td>
            <td className="chatBoxMessageTimestampCell">
              <input
                type="string"
                className="chatBoxMessageTimePicker"
                value={props.timer}
                disabled
              />
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default MessageBox;
