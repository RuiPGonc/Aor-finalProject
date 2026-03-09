import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export async function setNewPassword(password, userId, token, navigate) {
  try {
    return await fetch(
      `https://localhost:8443/backend/rest/criticalApp/newPassword/${userId}/${token}`,
      {
        method: "POST",
        headers: {
          Accept: "*/*",
          "Content-Type": "application/json",
          password: password,
        },
      }
    )
      .then((response) => {
        if (response.status === 402) {
          toast.error("Operation Time expired.", {
            position: toast.POSITION.TOP_LEFT,
            className: "toast-message",
            hideProgressBar: true,
            autoClose: 3000,
          });
          setTimeout(() => {navigate("/", { replace: true });}, 1500);
        } else if (response.status === 401) {
          toast.error("Invalid!", {
            position: toast.POSITION.TOP_LEFT,
            className: "toast-message",
            hideProgressBar: true,
            autoClose: 3000,
          });
        } else if (response.status === 500) {
          toast.error("Something went wrong. Please, try again!", {
            position: toast.POSITION.TOP_LEFT,
            className: "toast-message",
            hideProgressBar: true,
            autoClose: 3000,
          });
        } else {
          return response;
        }
      })
      .then((response) => {
        return response;
      });
  } catch (error) {
    console.error(error);
  }
}
