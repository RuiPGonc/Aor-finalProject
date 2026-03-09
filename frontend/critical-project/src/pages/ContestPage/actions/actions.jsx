import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export function getContestWinners(token, userId, navigate) {
  try {
    return fetch(
      `https://localhost:8443/backend/rest/criticalApp/contestwinners`,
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
          return null;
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

export function changeContestStatus(token, userId, contestId, state, navigate) {
  try {
    return fetch(
      `https://localhost:8443/backend/rest/criticalApp/contest/${contestId}/open`,
      {
        method: "PUT",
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
          toast.error("You don't have contest manager permitions", {
            position: toast.POSITION.TOP_LEFT,
            className: "toast-message",
            hideProgressBar: true,
            autoClose: 3000,
          });
          return null;
        } else if (response.status === 405) {
          toast.warning("There is contest's mandatory information missing!", {
            position: toast.POSITION.TOP_LEFT,
            className: "toast-message",
            hideProgressBar: true,
            autoClose: 3000,
          });
          return null;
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

export function editContest(token, userId, contestId, contestInfo, navigate) {
  try {
    return fetch(
      `https://localhost:8443/backend/rest/criticalApp/contest/${contestId}/editInfo`,
      {
        method: "PUT",
        headers: {
          Accept: "*/*",
          "Content-Type": "application/json",
          token: token,
          userId: userId,
        },
        body: JSON.stringify(contestInfo),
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
          toast.error("You don't have contest manager permitions", {
            position: toast.POSITION.TOP_LEFT,
            className: "toast-message",
            hideProgressBar: true,
            autoClose: 3000,
          });
          return null;
        } else if (response.status === 405) {
          toast.warning("There is contest's mandatory information missing!", {
            position: toast.POSITION.TOP_LEFT,
            className: "toast-message",
            hideProgressBar: true,
            autoClose: 3000,
          });
          return null;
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

export function editContestDetais_Rules(
  token,
  userId,
  contestId,
  contestInfo,
  details,
  navigate
) {
  try {
    return fetch(
      `https://localhost:8443/backend/rest/criticalApp/contest/${contestId}/editDetailsRules_${details}`,
      {
        method: "PUT",
        headers: {
          Accept: "*/*",
          "Content-Type": "application/json",
          token: token,
          userId: userId,
        },
        body: JSON.stringify(contestInfo),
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
          toast.error("You don't contest manager permitions", {
            position: toast.POSITION.TOP_LEFT,
            className: "toast-message",
            hideProgressBar: true,
            autoClose: 3000,
          });
          return null;
        } else if (response.status === 405) {
          toast.warning("There is contest's mandatory information missing!", {
            position: toast.POSITION.TOP_LEFT,
            className: "toast-message",
            hideProgressBar: true,
            autoClose: 3000,
          });
          return null;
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

export function applyContest(token, userId, contestId, projectId, navigate) {
  try {
    return fetch(
      `https://localhost:8443/backend/rest/criticalApp/project/${projectId}/applyContest/${contestId}`,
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
        } else if (response.status === 404) {
          toast.error("You don't have contest manager permitions", {
            position: toast.POSITION.TOP_LEFT,
            className: "toast-message",
            hideProgressBar: true,
            autoClose: 3000,
          });
        } else if (response.status === 405) {
          toast.error("Your project's state doesn't allow the application!", {
            position: toast.POSITION.TOP_LEFT,
            className: "toast-message",
            hideProgressBar: true,
            autoClose: 3000,
          });
        } else if (response.status === 407) {
          toast.error(
            "The contest isn't on Open state. Applications are not allowed."
            , {
              position: toast.POSITION.TOP_LEFT,
              className: "toast-message",
              hideProgressBar: true,
              autoClose: 3000,
            });
        } else if (response.status === 406) {
          toast.error(
            "Your project has already been applied to one contest. New applications are not allowed."
            , {
              position: toast.POSITION.TOP_LEFT,
              className: "toast-message",
              hideProgressBar: true,
              autoClose: 3000,
            });
        } else if (response.status === 408) {
          toast.error(
            "The project has tasks with an ending date posterior to the contest's ending date. Those tasks must be changed before applying."
            , {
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

export function getContestStatistic(token, userId, contestId, navigate) {
  try {
    return fetch(
      `https://localhost:8443/backend/rest/criticalApp/contestStatistic/${contestId}`,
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
        } else if (response.status === 404) {
          toast.error("You don't have contest manager permitions", {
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
