


import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

/*
    <ToastContainer />

*/
export async function getWorkPlaces(token, userId, navigate) {
    try {
      return await fetch(
    `https://localhost:8443/backend/rest/criticalApp/workPlaces/${userId}`,
        {
          method: "GET",
          headers: {
            Accept: "application/json",
            token: token,
          },
        }
      )
        .then((response) => {
          if (response.status !== 200) {
            toast.error( "Your request was denied. The session is over. Login and try again."
            , {
              position: toast.POSITION.TOP_LEFT,
              className: "toast-message",
              hideProgressBar: true,
              autoClose: 3000,
            });

            setTimeout(() => {navigate("/", { replace: true });}, 1500);
          } else {
            console.log("success");
            return response;
          }
        })
        .then((response) => response.json())
        .then((response) => {
          return response;
        });
    } catch (error) {
      console.error(error);
    }
  }

  export async function updateUserInfo(token, userId, inputs, navigate) {
    try {
   
      return await fetch(
    `https://localhost:8443/backend/rest/criticalApp/user/${userId}/profile`,
        {
          method: "POST",
          headers: {
            Accept: "*/*",
            "Content-Type": "application/json",
            token: token,

          },
          body: JSON.stringify(inputs),
        }
      )
        .then((response) => {
          if (response.status === 403 || response.status=== 402 || response.status===401) {
            toast.error( "Your request was denied. The session is over. Login and try again.", {
              position: toast.POSITION.TOP_LEFT,
              className: "toast-message",
              hideProgressBar: true,
              autoClose: 3000,
            });

            setTimeout(() => {navigate("/", { replace: true });}, 1500);
          } else if(response.status===400) {
      
              toast.error(  "Something went wrong. Please, try again!", {
                position: toast.POSITION.TOP_LEFT,
                className: "toast-message",
                hideProgressBar: true,
                autoClose: 3000,
              });
          }else{
            return response;
          }
        })
        .then((response) => {
          console.log(response)
          return response;
        });
    } catch (error) {
      console.error(error);
    }
  }