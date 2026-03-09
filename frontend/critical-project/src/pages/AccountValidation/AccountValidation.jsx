// V1
import React from "react";
import { useEffect, useState } from "react";
import "./AccountValidation.css";
import ValidatedPanel from "./components/ValidatedPanel";
import InvalidatedPanel from "./components/InvalidatedPanel";
import { useParams, useNavigate } from "react-router-dom";
import { performValidateAccount } from "./actions/performValidateAccount";

function AccountValidation() {
  const navigate = useNavigate();
  const { registrationToken } = useParams();
  const [pageStatus, setPageStatus] = useState(null);
  const [userId, setUserId] = useState();

  useEffect(() => {
    const performValidateAccount = async () => {
      const info = registrationToken.split("&");
      const id = info[0];
      const token = info[1];
      setUserId(id);

      // check account validation
      try {
        const response = await fetch(
          `https://localhost:8443/backend/rest/criticalApp/confirmAccount/${id}/${token}`,
          {
            method: "POST",
            mode: "cors",
            headers: {
              Accept: "*/*",
              "Content-Type": "application/json",
            },
          }
        );

        if (response.status === 200 || response.status === 400) {
          setPageStatus(200);
        } else if (response.status === 403) {
          setPageStatus(403);
        } else {
          setPageStatus(500);
        }
      } catch (error) {
        console.error("Error occurred during API call:", error);
        setPageStatus(500);
      }
    };
    performValidateAccount();
  }, []);

  if (pageStatus === 200) {
    console.log("STATUS DEVOLVIDO: 200");
    return <ValidatedPanel title="Success!" subtitle="we're waiting for you" />;
  } else if (pageStatus === 403) {
    console.log("STATUS DEVOLVIDO: 403");
    return <ValidatedPanel title="Ups!" subtitle="user already registered" />;
  } else if (pageStatus === 500) {
    console.log("STATUS DEVOLVIDO: 500");
    return <InvalidatedPanel user={userId} />
  }

  // Render a loading state or placeholder component while waiting for the API response
  return <div>Loading...</div>;
}

export default AccountValidation;

// V2
// import React from "react";
// import { useEffect, useState } from "react";
// import "./AccountValidation.css";
// import ValidatedPanel from "./components/ValidatedPanel";
// import InvalidatedPanel from "./components/InvalidatedPanel";
// import { useParams, useNavigate } from "react-router-dom";
// import { performValidateAccount } from "./actions/performValidateAccount";

// function AccountValidation() {
//   const { registrationToken } = useParams();
//   const navigate = useNavigate();
//   const [userId, setUserId] = useState();
//   const [pageStatus, setPageStatus] = useState(null);

//   useEffect(() => {
//     console.log(registrationToken);
//     const info = registrationToken.split("&");
//     const id = info[0];
//     const token = info[1];
//     setUserId(id);
//     performValidateAccount(id, token, navigate).then((response) => {
//       if (typeof response.status !== "undefined") {
//         console.log("###");
//         console.log(response);
//         if (response.status === "200") {
//           console.log("STATUS DEVOLVIDO: 200");
//           setPageStatus(200);
//         } else if (response.status === 403) {
//           console.log("STATUS DEVOLVIDO: 403");
//           setPageStatus(403);
//         } else {
//           console.log("STATUS DEVOLVIDO: 500");
//           setPageStatus(500);
//         }
//       } else {
//         console.log("STATUS DEVOLVIDO: 500");
//         setPageStatus(500);
//       }
//     });
//   }, []);

//   // CONDITIONAL RENDERING
//   if (pageStatus === 200) {
//     console.log("STATUS DEVOLVIDO: 200");
//     return <ValidatedPanel title="Success!" subtitle="we're waiting for you" />;
//   } else if (pageStatus === 403) {
//     console.log("STATUS DEVOLVIDO: 403");
//     return <ValidatedPanel title="Ups!" subtitle="user already registered" />;
//   } else if (pageStatus === 500) {
//     console.log("STATUS DEVOLVIDO: 500");
//     return <InvalidatedPanel user={userId} />;
//   }

//   // Render a loading state or placeholder component while waiting for the API response
//   return <div>Loading...</div>;
// }

// export default AccountValidation;
