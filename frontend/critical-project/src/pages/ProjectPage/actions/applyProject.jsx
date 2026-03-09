import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export async function applyProject() {}

export async function editDescription(
  token,
  userId,
  projId,
  newDescription,
  navigate
) {
  try {
    return await fetch(
      `https://localhost:8443/backend/rest/criticalApp/projectDescription/${projId}`,
      {
        method: "POST",
        headers: {
          Accept: "*/*",
          "Content-Type": "application/json",
          token: token,
          userId: userId,
        },
        body: JSON.stringify(newDescription),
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
          toast.error(
            "You can't edit this project's description. This action is exclusive to the project's managers."
            , {
              position: toast.POSITION.TOP_LEFT,
              className: "toast-message",
              hideProgressBar: true,
              autoClose: 3000,
            });
        } else if (response.status === 405) {
          toast.warning("Description can't be empty!", {
            position: toast.POSITION.TOP_LEFT,
            className: "toast-message",
            hideProgressBar: true,
            autoClose: 3000,
          });
        } else if (response.status === 408) {
          toast.warning("The project state doesn't allow changes!", {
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

export async function getProjectSkills(token, userId, projId, navigate) {
  try {
    return await fetch(
      `https://localhost:8443/backend/rest/criticalApp/project/${projId}/skills`,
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
export async function addProjSkill(token, userId, projectId, skill, navigate) {
  try {
    return await fetch(
      `https://localhost:8443/backend/rest/criticalApp/project/${projectId}/newSkill`,
      {
        method: "POST",
        headers: {
          Accept: "*/*",
          "Content-Type": "application/json",
          token: token,
          userId: userId,
        },
        body: JSON.stringify(skill),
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
        } else if (response.status === 405) {
          toast.warning("The selected skill is already in your skill's list.", {
            position: toast.POSITION.TOP_LEFT,
            className: "toast-message",
            hideProgressBar: true,
            autoClose: 3000,
          });
          return null;
        } else if (response.status === 404) {
          toast.error("This action is exclusive to the project's managers.", {
            position: toast.POSITION.TOP_LEFT,
            className: "toast-message",
            hideProgressBar: true,
            autoClose: 3000,
          });
          return null;
        } else if (response.status === 408) {
          toast.warning("The project state doesn't allow changes!", {
            position: toast.POSITION.TOP_LEFT,
            className: "toast-message",
            hideProgressBar: true,
            autoClose: 3000,
          });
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
export async function removeProjSkill(
  token,
  userId,
  projectId,
  skill,
  navigate
) {
  const skillName = skill.skillName;
  try {
    return await fetch(
      `https://localhost:8443/backend/rest/criticalApp/project/${projectId}/skill/${skill}`,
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
        } else if (response.status === 400) {
          toast.error("Something went wrong. Please, try again!", {
            position: toast.POSITION.TOP_LEFT,
            className: "toast-message",
            hideProgressBar: true,
            autoClose: 3000,
          });
          return null;
        } else if (response.status === 404) {
          toast.error("This action is exclusive to the project's managers.", {
            position: toast.POSITION.TOP_LEFT,
            className: "toast-message",
            hideProgressBar: true,
            autoClose: 3000,
          });
          return null;
        } else if (response.status === 405) {
          toast.warning("There is only one skill. It can't be deleted!", {
            position: toast.POSITION.TOP_LEFT,
            className: "toast-message",
            hideProgressBar: true,
            autoClose: 3000,
          });
          return null;
        } else if (response.status === 408) {
          toast.warning("The project state doesn't allow changes!", {
            position: toast.POSITION.TOP_LEFT,
            className: "toast-message",
            hideProgressBar: true,
            autoClose: 3000,
          });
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

export async function addNewKeyWord(
  token,
  userId,
  projectId,
  onCreate,
  keyWord,
  navigate
) {
  try {
    return await fetch(
      `https://localhost:8443/backend/rest/criticalApp/projectKeyWords/${projectId}`,
      {
        method: "POST",
        headers: {
          Accept: "*/*",
          "Content-Type": "application/json",
          token: token,
          userId: userId,
        },
        body: JSON.stringify(keyWord),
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
        } else if (response.status === 405) {
          toast.warning("The keyword list can't be empty.", {
            position: toast.POSITION.TOP_LEFT,
            className: "toast-message",
            hideProgressBar: true,
            autoClose: 3000,
          });
          return null;
        } else if (response.status === 406) {
          toast.warning("The selected keyword select is already in your list.", {
            position: toast.POSITION.TOP_LEFT,
            className: "toast-message",
            hideProgressBar: true,
            autoClose: 3000,
          });
          return null;
        } else if (response.status === 404 && !onCreate) {
          toast.error("This action is exclusive to the project's managers.", {
            position: toast.POSITION.TOP_LEFT,
            className: "toast-message",
            hideProgressBar: true,
            autoClose: 3000,
          });
          return null;
        } else if (response.status === 408) {
          toast.error("The project state doesn't allow changes!", {
            position: toast.POSITION.TOP_LEFT,
            className: "toast-message",
            hideProgressBar: true,
            autoClose: 3000,
          });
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

export async function removeKeyWord(
  token,
  userId,
  projectId,
  keyWord,
  navigate
) {
  try {
    return await fetch(
      `https://localhost:8443/backend/rest/criticalApp/projectKeyWords/${projectId}`,
      {
        method: "DELETE",
        headers: {
          Accept: "*/*",
          "Content-Type": "application/json",
          token: token,
          userId: userId,
        },
        body: JSON.stringify(keyWord),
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
        } else if (response.status === 405) {
          toast.warning("The keyword can't be empty.", {
            position: toast.POSITION.TOP_LEFT,
            className: "toast-message",
            hideProgressBar: true,
            autoClose: 3000,
          });
          return null;
        } else if (response.status === 406) {
          toast.warning(
            "There is only one keyword in the project. It can't be deleted.", {
              position: toast.POSITION.TOP_LEFT,
              className: "toast-message",
              hideProgressBar: true,
              autoClose: 3000,
            });
          return null;
        } else if (response.status === 404) {
          toast.error("This action is exclusive to the project's managers.", {
            position: toast.POSITION.TOP_LEFT,
            className: "toast-message",
            hideProgressBar: true,
            autoClose: 3000,
          });
          return null;
        } else if (response.status === 408) {
          toast.error("The project state doesn't allow changes!", {
            position: toast.POSITION.TOP_LEFT,
            className: "toast-message",
            hideProgressBar: true,
            autoClose: 3000,
          });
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

export async function removeProjResource(
  token,
  userId,
  projectId,
  resource,
  navigate
) {
  try {
    return await fetch(
      `https://localhost:8443/backend/rest/criticalApp/project/${projectId}/resources/${resource}`,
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
        } else if (response.status === 400) {
          toast.error("Something went wrong. Please, try again!", {
            position: toast.POSITION.TOP_LEFT,
            className: "toast-message",
            hideProgressBar: true,
            autoClose: 3000,
          });
          return null;
        } else if (response.status === 404) {
          toast.error("This action is exclusive to the project's managers.", {
            position: toast.POSITION.TOP_LEFT,
            className: "toast-message",
            hideProgressBar: true,
            autoClose: 3000,
          });
          return null;
        } else if (response.status === 405) {
          toast.warning("There is only one skill. It can't be deleted!", {
            position: toast.POSITION.TOP_LEFT,
            className: "toast-message",
            hideProgressBar: true,
            autoClose: 3000,
          });
          return null;
        } else if (response.status === 408) {
          toast.error("The project state doesn't allow changes!", {
            position: toast.POSITION.TOP_LEFT,
            className: "toast-message",
            hideProgressBar: true,
            autoClose: 3000,
          });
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
export async function addNewResource(
  token,
  userId,
  projectId,
  resource,
  navigate
) {
  try {
    return await fetch(
      `https://localhost:8443/backend/rest/criticalApp/projectResources/${projectId}`,
      {
        method: "POST",
        headers: {
          Accept: "*/*",
          "Content-Type": "application/json",
          token: token,
          userId: userId,
        },
        body: JSON.stringify(resource),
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
        } else if (response.status === 406) {
          toast.warning("The selected resource is already in your list.", {
            position: toast.POSITION.TOP_LEFT,
            className: "toast-message",
            hideProgressBar: true,
            autoClose: 3000,
          });
          return null;
        } else if (response.status === 404) {
          toast.error("This action is exclusive to the project's managers.", {
            position: toast.POSITION.TOP_LEFT,
            className: "toast-message",
            hideProgressBar: true,
            autoClose: 3000,
          });
          return null;
        } else if (response.status === 408) {
          toast.error("The project state doesn't allow changes!", {
            position: toast.POSITION.TOP_LEFT,
            className: "toast-message",
            hideProgressBar: true,
            autoClose: 3000,
          });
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

export async function editProject(token, userId, projectId, inputs, navigate) {
  try {
    return await fetch(
      `https://localhost:8443/backend/rest/criticalApp/projectEdit/${projectId}`,
      {
        method: "POST",
        headers: {
          Accept: "*/*",
          "Content-Type": "application/json",
          token: token,
          userId: userId,
        },
        body: JSON.stringify(inputs),
      }
    )
      .then((response) => {
        console.log(response);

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
        } else if (response.status === 405) {
          toast.error("Project's info is not complete!", {
            position: toast.POSITION.TOP_LEFT,
            className: "toast-message",
            hideProgressBar: true,
            autoClose: 3000,
          });
          return null;
        } else if (response.status === 404) {
          toast.error("This action is exclusive to the project's managers.", {
            position: toast.POSITION.TOP_LEFT,
            className: "toast-message",
            hideProgressBar: true,
            autoClose: 3000,
          });
          return null;
        } else if (response.status === 406) {
          toast.error("The actual project's state doesn't allow the changes.", {
            position: toast.POSITION.TOP_LEFT,
            className: "toast-message",
            hideProgressBar: true,
            autoClose: 3000,
          });
          return null;
        } else if (response.status === 409) {
          toast.warning(
            "The project can't be Finished without completing all the tasks"
            , {
              position: toast.POSITION.TOP_LEFT,
              className: "toast-message",
              hideProgressBar: true,
              autoClose: 3000,
            });
          return null;
        } else if (response.status === 408) {
          toast.error("The project state doesn't allow changes!", {
            position: toast.POSITION.TOP_LEFT,
            className: "toast-message",
            hideProgressBar: true,
            autoClose: 3000,
          });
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
