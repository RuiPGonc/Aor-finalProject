import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export async function performEditTask(
  token,
  userId,
  projectId,
  taskId,
  task,
  navigate
) {
  try {
    return await fetch(
      `https://localhost:8443/backend/rest/criticalApp/project_${projectId}/taskEdition_${taskId}`,
      {
        method: "PUT",
        headers: {
          Accept: "*/*",
          "Content-Type": "application/json",
          token: token,
          userId: userId,
        },
        body: JSON.stringify(task),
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
        } else if (response.status === 404) {
          toast.error("You have no permitions to perform this action.", {
            position: toast.POSITION.TOP_LEFT,
            className: "toast-message",
            hideProgressBar: true,
            autoClose: 3000,
          });

        } else if (response.status === 400) {
          toast.error("Something went wrong. Please, try again!", {
            position: toast.POSITION.TOP_LEFT,
            className: "toast-message",
            hideProgressBar: true,
            autoClose: 3000,
          });
        } else if (response.status === 405) {
          toast.warning("The project state doesn't allow any edition.", {
            position: toast.POSITION.TOP_LEFT,
            className: "toast-message",
            hideProgressBar: true,
            autoClose: 3000,
          });

        } else if (response.status === 406) {
          toast.error(
            "Unhautorized. You requested a change that causes the contest end date to be exceeded, or you chose a date earlier than the current date."
            , {
              position: toast.POSITION.TOP_LEFT,
              className: "toast-message",
              hideProgressBar: true,
              autoClose: 3000,
            });

        } else if (response.status === 407) {
          toast.error("The project state doesn't allow editions.", {
            position: toast.POSITION.TOP_LEFT,
            className: "toast-message",
            hideProgressBar: true,
            autoClose: 3000,
          });

        } else if (response.status === 408) {
          toast.error(
            "The new starting date is prior to today's date or the new deadline is equal or posterior to the end date of the contest"
            , {
              position: toast.POSITION.TOP_LEFT,
              className: "toast-message",
              hideProgressBar: true,
              autoClose: 3000,
            });

        } else if (response.status === 409) {
          toast.error("Project not found.", {
            position: toast.POSITION.TOP_LEFT,
            className: "toast-message",
            hideProgressBar: true,
            autoClose: 3000,
          });

        } else if (response.status === 410) {
          toast.error(
            "The task edition causes overlapping with precedent tasks. You must resolve all the conflicts before editing this task."
            , {
              position: toast.POSITION.TOP_LEFT,
              className: "toast-message",
              hideProgressBar: true,
              autoClose: 3000,
            });

        } else {
          return "200";
        }
      })
      .then((response) => {
        return response;
      });
  } catch (error) {
    console.error(error);
  }
}
