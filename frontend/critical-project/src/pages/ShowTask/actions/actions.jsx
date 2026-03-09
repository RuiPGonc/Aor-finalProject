import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export async function deleteTask(token, userId, projId, taskId, navigate) {
  try {
    return await fetch(
      `https://localhost:8443/backend/rest/criticalApp/project_${projId}/task_${taskId}`,
      {
        method: "DELETE",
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
        } else if (response.status === 404) {
          toast.error("You don't have permissions to perform this action.", {
            position: toast.POSITION.TOP_LEFT,
            className: "toast-message",
            hideProgressBar: true,
            autoClose: 3000,
          });
        } else if (response.status === 405) {
          toast.error(
            "This task can't be deleted while you're in the contest.",
            {
              position: toast.POSITION.TOP_LEFT,
              className: "toast-message",
              hideProgressBar: true,
              autoClose: 3000,
            }
          );

          //se o proj não estiver num concurso no estado OnGoing, a task pode ser apagada
        } else if (response.status === 406) {
          console.log(response);
          // toast.error(
          //   "The selected task preceed other(s) task(s). You must resolve all conflicts before delete it.")
          return response.json();
        } else if (response.status === 407) {
          toast.error("The project is Cancelled. It can't be edited.", {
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
