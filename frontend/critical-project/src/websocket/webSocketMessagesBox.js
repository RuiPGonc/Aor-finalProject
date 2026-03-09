import * as React from "react";
import { useStore } from "../stores/UserStore";

function UseWebSocketsMessageBox(token) {
 
  const addMessages = useStore((state) => state.addMessages);
  const WS_URL =
    "wss://localhost:8443/backend/websocket/message/";

  React.useEffect(() => {
    const websocket = new WebSocket(WS_URL + token);
    websocket.onopen = () => {
      console.log("connected");
    };
    websocket.onmessage = (event) => {
      const data = event.data;
      addMessages(data);
      
    };
    return () => {
      
    };
  }, []);
}
export default UseWebSocketsMessageBox;
