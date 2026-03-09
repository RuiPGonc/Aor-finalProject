import { checkPasswordStrength } from "./checkPasswordStrength";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export function performRegistration(email, security, navigate) {

    console.log(JSON.stringify(email));
    console.log(JSON.stringify(security));

    if (checkPasswordStrength(security)){

        fetch(
            "https://localhost:8443/backend/rest/criticalApp/newUser",
            {
              method: "POST",
              headers: {
                Accept: "*/*",
                "Content-Type": "application/json",
                password: security.password
              },
              body:JSON.stringify(email)
            }
          ).then(function (response) {
            if (response.status === 200) {
              toast.info( "Please verify your email inbox and conclude registration.", {
                position: toast.POSITION.TOP_LEFT,
                className: "toast-message",
                hideProgressBar: true,
                autoClose: 3000,
              });
              setTimeout(() => {navigate("/", { replace: true });}, 2500);
            
            } else if (response.status === 409) {
              toast.error( "This email account has already been registered.", {
                position: toast.POSITION.TOP_LEFT,
                className: "toast-message",
                hideProgressBar: true,
                autoClose: 3000,
              });
            } else {
              toast.error( "Something went wrong.", {
                position: toast.POSITION.TOP_LEFT,
                className: "toast-message",
                hideProgressBar: true,
                autoClose: 3000,
              });
            }
          });
    }

}