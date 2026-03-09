import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export async function performNewValidation(userId, validationType, navigate) {
  console.log("SEND A NEW LINK EMAIL " + userId + " " + validationType);

  
  try {
    return await fetch(
      `https://localhost:8443/backend/rest/criticalApp/newValidation/${validationType}`,
      {
        method: "POST",
        mode: "cors",
        headers: {
          Accept: "*/*",
          "Content-Type": "application/json",
          userId: userId,
        },
      }
    ).then((response) => {
      console.log(response.status);
      if (response.status === 200) {
        toast.error(
          "A new email has been sent. Check your email account and click the link!"
          , {
            position: toast.POSITION.TOP_LEFT,
            className: "toast-message",
            hideProgressBar: true,
            autoClose: 3000,
          });
          setTimeout(() => {navigate("/", { replace: true });}, 1500);      } else {
        return response;
      }
    });
  } catch (error) {
    console.error("Sending error!");
  }
}
