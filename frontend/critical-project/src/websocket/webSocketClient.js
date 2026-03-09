import * as React from "react";
import { useStore } from "../stores/UserStore";

function UseWebSockets(token) {
 
  const addNotification = useStore((state) => state.addNotification);
  const WS_URL =
    "wss://localhost:8443/backend/websocket/notifier/";

  React.useEffect(() => {
    const websocket = new WebSocket(WS_URL + token);
    websocket.onopen = () => {
      console.log("connected");
    };
    websocket.onmessage = (event) => {
      const data = event.data;
        addNotification(data);
      
    };
    return () => {
      
    };
  }, []);
}
export default UseWebSockets;
