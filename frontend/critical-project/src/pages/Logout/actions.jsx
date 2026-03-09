export async function backendLogout(token) {
  try {
    return await fetch(
      `https://localhost:8443/backend/rest/criticalApp/logout`,
      {
        method: "POST",
        headers: {
          Accept: "application/json",
          token: token,
        },
      }
    ).then((response) => {
      if (response.status === 200) {
        console.log("Logout Success!");
        
      }
    });
  } catch (error) {
    console.error(error);
  }
}