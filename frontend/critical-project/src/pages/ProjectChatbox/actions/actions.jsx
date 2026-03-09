import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export async function sendPrivateMessage() {
  console.log("PRIVATE MESSAGE: SENT");
}

export async function getChatProjectMessages(token, userId, projId, navigate) {
  try {
    return await fetch(
      `https://localhost:8443/backend/rest/criticalApp/project/messages/${projId}`,
      {
        method: "GET",
        headers: {
          Accept: "*/*",
          "Content-Type": "application/json",
          token: token,
          userId: userId,
        },
      }
    )
      .then((response) => {
        if (
          response.status === 403 ||
          response.status === 402 ||
          response.status === 401
        ) {
          toast.error(
            "Your request was denied. The session is over. Login and try again.",
            {
              position: toast.POSITION.TOP_LEFT,
              className: "toast-message",
              hideProgressBar: true,
              autoClose: 3000,
            }
          );
          setTimeout(() => {navigate("/", { replace: true });}, 1500);
        } else if (response.status === 400) {
          toast.error("Something went wrong. Please, try again!", {
            position: toast.POSITION.TOP_LEFT,
            className: "toast-message",
            hideProgressBar: true,
            autoClose: 3000,
          });
        } else if (response.status === 404) {
          toast.error(
            "You're not member of this project. You can't access this info."
            , {
              position: toast.POSITION.TOP_LEFT,
              className: "toast-message",
              hideProgressBar: true,
              autoClose: 3000,
            });
        } else {
          return response.json();
        }
      })
      .then((response) => {
        return response;
      });
  } catch (error) {
    console.error(error);
  }
}

export async function sendMessagetoChat_Project(
  token,
  userId,
  projId,
  message,
  navigate
) {
  try {
    console.log(message);
    return await fetch(
      `https://localhost:8443/backend/rest/criticalApp/project/${projId}/message`,
      {
        method: "POST",
        headers: {
          Accept: "*/*",
          "Content-Type": "application/json",
          token: token,
          userId: userId,
        },
        body: JSON.stringify(message),
      }
    )
      .then((response) => {
        if (
          response.status === 403 ||
          response.status === 402 ||
          response.status === 401
        ) {
          toast.error(
            "Your request was denied. The session is over. Login and try again.",
            {
              position: toast.POSITION.TOP_LEFT,
              className: "toast-message",
              hideProgressBar: true,
              autoClose: 3000,
            }
          );
          setTimeout(() => {navigate("/", { replace: true });}, 1500);
        } else if (response.status === 400) {
          toast.error("Something went wrong. Please, try again!", {
            position: toast.POSITION.TOP_LEFT,
            className: "toast-message",
            hideProgressBar: true,
            autoClose: 3000,
          });
        } else if (response.status === 404) {
          toast.error(
            "You're not member of this project. You can't send messages."
            , {
              position: toast.POSITION.TOP_LEFT,
              className: "toast-message",
              hideProgressBar: true,
              autoClose: 3000,
            });
        } else {
          return response.json();
        }
      })
      .then((response) => {
        return response;
      });
  } catch (error) {
    console.error(error);
  }
}
