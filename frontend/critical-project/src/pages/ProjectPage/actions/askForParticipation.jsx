import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export async function askForParticipation(token, userId, projectId, navigate) {
  try {
    return await fetch(
      `https://localhost:8443/backend/rest/criticalApp/user/projectPropose/${projectId}`,
      {
        method: "POST",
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
          toast.warning("The user is already a member of this project!",
          {
            position: toast.POSITION.TOP_LEFT,
            className: "toast-message",
            hideProgressBar: true,
            autoClose: 3000,
          }
        );
        } else if (response.status === 405) {
          toast.error("The project has reached the limit number of members.",
          {
            position: toast.POSITION.TOP_LEFT,
            className: "toast-message",
            hideProgressBar: true,
            autoClose: 3000,
          }
        );
        } else if (response.status === 406) {
          toast.error(
            "The user can only propose himself once. This user has other proposals or invitations for the project. In case of invitations, check the notifications and accept the invitation to integrate the project."
            ,
            {
              position: toast.POSITION.TOP_LEFT,
              className: "toast-message",
              hideProgressBar: true,
              autoClose: 3000,
            }
          );
        } else if (response.status === 408) {
          toast.error("You can't integrate this project.",
          {
            position: toast.POSITION.TOP_LEFT,
            className: "toast-message",
            hideProgressBar: true,
            autoClose: 3000,
          }
        );
        } else {
          return response;
        }
      })
      .then((info) => {
        return info;
      });
  } catch (error) {
    console.error(error);
  }
}
