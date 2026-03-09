import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export function getChatUsers(token, userId, navigate) {
  try {
    return fetch(
      `https://localhost:8443/backend/rest/criticalApp/user/messages/chatUsers`,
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
          return null;
        } else {
          return response.json();
        }
      })
      .then((skills) => {
        return skills;
      });
  } catch (error) {
    console.error(error);
  }
}

export function getMessagesWithUser(token, userId, userId_To, navigate) {
  if (typeof userId_To !== "undefined") {
    try {
      return fetch(
        `https://localhost:8443/backend/rest/criticalApp/user/messages/${userId_To}`,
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
            return null;
          } else {
            return response.json();
          }
        })
        .then((skills) => {
          return skills;
        });
    } catch (error) {
      console.error(error);
    }
  }
}

export function sendMessageToUser(token, userId, userId_To, message, navigate) {
  try {
    return fetch(
      `https://localhost:8443/backend/rest/criticalApp/user/newMessage/${userId_To}`,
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
          return null;
        } else {
          return response.json();
        }
      })
      .then((skills) => {
        return skills;
      });
  } catch (error) {
    console.error(error);
  }
}
