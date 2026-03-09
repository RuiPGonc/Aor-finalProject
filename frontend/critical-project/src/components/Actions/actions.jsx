import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export async function getUserInfo(token, userId,userId_info, navigate) {
    try {
   
      return await fetch(
    `https://localhost:8443/backend/rest/criticalApp/userInfo/${userId_info}`,
        {
          method: "GET",
          headers: {
            Accept: "*/*",
            "Content-Type": "application/json",
            token: token,
            userId:userId
          },
        }
      )
        .then((response) => {
          if (response.status === 403 || response.status=== 402 || response.status===401) {
            toast.error(
              "Your request was denied. The session is over. Login and try again.", {
                position: toast.POSITION.TOP_LEFT,
                className: 'toast-message',
                hideProgressBar: true,
                autoClose: 3000,
              });
              setTimeout(() => {navigate("/", { replace: true });}, 1500);

          } else if(response.status===400) {
            toast.error(
              "Something went wrong. Please, try again!", {
                position: toast.POSITION.TOP_LEFT,
                className: 'toast-message',
                hideProgressBar: true,
                autoClose: 3000,
              });
              return null;
          }else{
            return response.json();
          }
        })
        .then((info) =>  {
          return info;
        });
    } catch (error) {
      console.error(error);
    }
  }

  export async function getUserNotifs(token, userId,userId_notif, navigate) {
    try {
   
      return await fetch(
    `https://localhost:8443/backend/rest/criticalApp/userNotifications/${userId_notif}`,
        {
          method: "GET",
          headers: {
            Accept: "*/*",
            "Content-Type": "application/json",
            token: token,
            userId:userId,
          },
        }
      )
        .then((response) => {
          if (response.status === 403 || response.status=== 402 || response.status===401) {
            toast.error(
              "Your request was denied. The session is over. Login and try again.", {
                position: toast.POSITION.TOP_LEFT,
                className: 'toast-message',
                hideProgressBar: true,
                autoClose: 3000,
              });
              setTimeout(() => {navigate("/", { replace: true });}, 1500);
          } else if(response.status===400) {
            toast.error(
              "Something went wrong. Please, try again!", {
                position: toast.POSITION.TOP_LEFT,
                className: 'toast-message',
                hideProgressBar: true,
                autoClose: 3000,
              });

              return null;
          }else{
            return response.json();
          }
        })
        .then((info) =>  {
          return info;
        });
    } catch (error) {
      console.error(error);
    }
  }

  
  export async function readNotifs(token, userId,notifId, navigate) {
    try {
   
      return await fetch(
    `https://localhost:8443/backend/rest/criticalApp/readNotif/${notifId}`,
        {
          method: "GET",
          headers: {
            Accept: "*/*",
            "Content-Type": "application/json",
            token: token,
            userId:userId,
          },
        }
      )
        .then((response) => {
          if (response.status === 403 || response.status=== 402 || response.status===401) {
            toast.error(
              "Your request was denied. The session is over. Login and try again.", {
                position: toast.POSITION.TOP_LEFT,
                className: 'toast-message',
                hideProgressBar: true,
                autoClose: 3000,
              });
           
              setTimeout(() => {navigate("/", { replace: true });}, 1500);
          } else if(response.status===400) {
            toast.error(
              "Something went wrong. Please, try again!", {
                position: toast.POSITION.TOP_LEFT,
                className: 'toast-message',
                hideProgressBar: true,
                autoClose: 3000,
              });   
              return null;
          }else{
            return response.json();
          }
        })
        .then((info) =>  {
          return info;
        });
    } catch (error) {
      console.error(error);
    }
  }

  
  export async function InviteResponse(token, userId,notifId,response, navigate) {
    try {
   
      return await fetch(
    `https://localhost:8443/backend/rest/criticalApp/notification/${notifId}/${response}`,
        {
          method: "POST",
          headers: {
            Accept: "*/*",
            "Content-Type": "application/json",
            token: token,
            userId:userId,
          },
        }
      )
        .then((response) => {
          console.log(response)
          if (response.status === 403 || response.status=== 402 || response.status===401) {
            toast.error(
              "Your request was denied. The session is over. Login and try again.", {
                position: toast.POSITION.TOP_LEFT,
                className: 'toast-message',
                hideProgressBar: true,
                autoClose: 3000,
              });
              setTimeout(() => {navigate("/", { replace: true });}, 1500);
          } else if(response.status===400) {
            toast.error(
              "Something went wrong. Please, try again!", {
                position: toast.POSITION.TOP_LEFT,
                className: 'toast-message',
                hideProgressBar: true,
                autoClose: 3000,
              });

              return response;
          }else if(response.status===201) {
            toast.warning(
              "Success. (Error on the project's manager notification", {
                position: toast.POSITION.TOP_LEFT,
                className: 'toast-message',
                hideProgressBar: true,
                autoClose: 3000,
              });

              return response.json();
          } else if(response.status===404) {
            toast.error(
              "Notification not found!", {
                position: toast.POSITION.TOP_LEFT,
                className: 'toast-message',
                hideProgressBar: true,
                autoClose: 3000,
              });

              return response;
          } else if(response.status===405) {
            toast.error(
              "The project already has the maximum number of elements.", {
                position: toast.POSITION.TOP_LEFT,
                className: 'toast-message',
                hideProgressBar: true,
                autoClose: 3000,
              });

              return response;
              
          }else if(response.status===406) {
            toast.error(
              "The user is member of another project or is a contest manager.", {
                position: toast.POSITION.TOP_LEFT,
                className: 'toast-message',
                hideProgressBar: true,
                autoClose: 3000,
              });
              return response;
          }else if(response.status===407) {
            toast.error(
              "This notification has already been responded.", {
                position: toast.POSITION.TOP_LEFT,
                className: 'toast-message',
                hideProgressBar: true,
                autoClose: 3000,
              });
               
              return response;
          }else{
            return response;
          }
        })
        .then((info) =>  {
          return info;
        });
    } catch (error) {
      console.error(error);
    }
  }
