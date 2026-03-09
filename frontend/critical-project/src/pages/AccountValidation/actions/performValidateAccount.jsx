import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export async function performValidateAccount(userId, token, navigate) {
  try {
    return await fetch(
      `https://localhost:8443/backend/rest/criticalApp/confirmAccount/${userId}/${token}`,
      {
        method: "POST",
        mode: "cors",
        headers: {
          Accept: "*/*",
          "Content-Type": "application/json",
        },
      }
    ).then((response) => {
      console.log(response.status);
      if (response.status === 200) {
        toast.error("Account validated!", {
          position: toast.POSITION.TOP_LEFT,
          className: "toast-message",
          hideProgressBar: true,
          autoClose: 3000,
        });
        return;
      } else if (response.status === 403) {
        toast.error("Already registered!", {
          position: toast.POSITION.TOP_LEFT,
          className: "toast-message",
          hideProgressBar: true,
          autoClose: 3000,
        });
        return;
      } else {
        return response.json();
      }
    });
  } catch (error) {
    console.error("Validation error!");
    const resp = { status: "500" };
    return resp;
  }
}
