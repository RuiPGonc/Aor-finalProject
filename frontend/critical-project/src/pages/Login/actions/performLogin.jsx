import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export async function performLogin(credentials, navigate) {
  console.log(credentials.email);
  console.log(credentials.password);
  try {
    return await fetch(
      "https://localhost:8443/backend/rest/criticalApp/login",
      {
        method: "POST",
        mode: "cors",
        headers: {
          Accept: "*/*",
          "Content-Type": "application/json",
          email: credentials.email,
          password: credentials.password,
        },
      }
    ).then((response) => {
      console.log(response.status);
      if (response.status === 401) {

        toast.warning("Please validate your registration first.", {
          position: toast.POSITION.TOP_LEFT,
          className: "toast-message",
          hideProgressBar: true,
          autoClose: 3000,
        });
        
        setTimeout(() => {navigate("/", { replace: true });}, 1500);

        // ------------------------------------------------------
      } else if (response.status == 400) {
        toast.error("Login denied. Check the credentials.", {
          position: toast.POSITION.TOP_LEFT,
          className: "toast-message",
          hideProgressBar: true,
          autoClose: 3000,
        });
        setTimeout(() => {navigate("/", { replace: true });}, 1500);

        // ------------------------------------------------------
      } else if (response.status === 200) {
        console.log("login success");
        return response.json();
      }
    });
  } catch (error) {
    console.error("login error");
  }
}
