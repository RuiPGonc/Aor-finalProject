import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../../../stores/UserStore";
import {sendMessageToUser} from "../actions/ChatBox_actions";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


function NewMessageForm(props){
  const navigate = useNavigate();
  const userId = useStore((state) => state.userId);
  const token = useStore((state) => state.token);
  const profileComplete = useStore((state) => state.profileComplete);
  const [newMessage, setNewMessage] = useState({});
  

  useEffect(() => {
    if (!userId && profileComplete === false) {
      navigate("/", { replace: true });
    }
  },[])

    const handleChange = (event) => {
     
      const name = event.target.name;
        const value = event.target.value;
        setNewMessage((values) => ({ ...values, [name]: value}));
    };

    // envia mensagem do formulário
    const handleSubmit = (event) => {
      const userId_To=props.userId_to;
        event.preventDefault();
sendMessageToUser(token,userId,userId_To,newMessage,navigate).then((response)=>{
        props.onMessageSent(userId_To)
       })
       setNewMessage("")
    }

    return(
      <>    <ToastContainer />
        <form onSubmit={handleSubmit}>
        <table className="newMessageInputTable">
          <tbody>
            <tr>
              <td className="newMessageInputCell">
                <textarea
                  type="text"
                  name="body"
                  className="newMessageInput"
                  value={newMessage.body || ""}
                  placeholder="Write message..."
                  onChange={handleChange}
                />
              </td>
              <td className="newMessageButtonCell">
                <input type="submit" className="newMessageButton" value="send"/>
              </td>
            </tr>
          </tbody>
        </table>
      </form>
      </>

    )
}

export default NewMessageForm;