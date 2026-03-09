import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export function checkPasswordStrength(security) {

    const checkPasswordStrength = (password) => {
        let ps = /^(?=.*\d)(?=.*[!@#$%^&*])(?=.*[a-z])(?=.*[A-Z]).{8,}$/;
        return ps.test(password);
      } 

      if (!checkPasswordStrength(security.password)) {
        toast.warning( "The new Password must have at least 8 characters, between symbols(! @ # $ % ^ and *), lower cases, upper cases and numbers.", {
          position: toast.POSITION.TOP_LEFT,
          className: "toast-message",
          hideProgressBar: true,
          autoClose: 3000,
        });

      } else {
        if(security.password !== security.passwordConfirmation) {
          toast.error( "Password and Confirmation Password should be equals", {
            position: toast.POSITION.TOP_LEFT,
            className: "toast-message",
            hideProgressBar: true,
            autoClose: 3000,
          });
        } else {
            return true;
        }
    }     
}