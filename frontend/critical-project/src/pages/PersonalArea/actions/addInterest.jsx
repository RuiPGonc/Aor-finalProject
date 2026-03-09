import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export async function addInterest(inputs) {
  console.log("+ " + JSON.stringify(inputs));
}

export function getUserInterests(token, userId, userId_info, navigate) {
  try {
    return fetch(
      `https://localhost:8443/backend/rest/criticalApp/user/${userId_info}/interests`,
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
          toast.error( "Your request was denied. The session is over. Login and try again.", {
            position: toast.POSITION.TOP_LEFT,
            className: "toast-message",
            hideProgressBar: true,
            autoClose: 3000,
          });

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
      .then((skills) => {
        return skills;
      });
  } catch (error) {
    console.error(error);
  }
}

export function getallInterests(token, userId, navigate) {
  try {
    return fetch(
      `https://localhost:8443/backend/rest/criticalApp/user/${userId}/allInterests`,
      {
        method: "GET",
        headers: {
          Accept: "*/*",
          "Content-Type": "application/json",
          token: token,
        },
      }
    )
      .then((response) => {
        if (
          response.status === 403 ||
          response.status === 402 ||
          response.status === 401
        ) {
          toast.error( "Your request was denied. The session is over. Login and try again.", {
              position: toast.POSITION.TOP_LEFT,
              className: "toast-message",
              hideProgressBar: true,
              autoClose: 3000,
            });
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
      .then((skills) => {
        return skills;
      });
  } catch (error) {
    console.error(error);
  }
}

export async function addUserInterests(token, userId, interest, navigate) {
  try {
    return await fetch(
      `https://localhost:8443/backend/rest/criticalApp/user/${userId}/newInterest`,
      {
        method: "POST",
        headers: {
          Accept: "*/*",
          "Content-Type": "application/json",
          token: token,
        },
        body: JSON.stringify(interest),
      }
    )
      .then((response) => {
        if (
          response.status === 403 ||
          response.status === 402 ||
          response.status === 401
        ) {
          toast.error( "Your request was denied. The session is over. Login and try again.", {
            position: toast.POSITION.TOP_LEFT,
            className: "toast-message",
            hideProgressBar: true,
            autoClose: 3000,
          });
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

          toast.error( "The selected Interest is already in you Interest's list.", {
            position: toast.POSITION.TOP_LEFT,
            className: "toast-message",
            hideProgressBar: true,
            autoClose: 3000,
          });
        } else {
          return response.json();
        }
      })
      .then((info) => {
        return info;
      });
  } catch (error) {
    console.error(error);
  }
}

export async function removeUserInterests(
  token,
  userId,
  interestName,
  navigate
) {
  const interest = { interestName: interestName };
  console.log("aqui");
  console.log(interest);
  try {
    return await fetch(
      `https://localhost:8443/backend/rest/criticalApp/user/${userId}/interest`,
      {
        method: "DELETE",
        headers: {
          Accept: "*/*",
          "Content-Type": "application/json",
          token: token,
        },
        body: JSON.stringify(interest),
      }
    )
      .then((response) => {
        if (
          response.status === 403 ||
          response.status === 402 ||
          response.status === 401
        ) {
          toast.error("Your request was denied. The session is over. Login and try again.", {
            position: toast.POSITION.TOP_LEFT,
            className: "toast-message",
            hideProgressBar: true,
            autoClose: 3000,
          });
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
      .then((info) => {
        return info;
      });
  } catch (error) {
    console.error(error);
  }
}
