// utils/auth.js
export const saveToken = (token) => {
  localStorage.setItem("token", token);
};

export const getToken = () => {
  return localStorage.getItem("token");
};

export const logout = async () => {
  try {
    await fetch("http://localhost:5000/api/auth/logout", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    });
  } catch (err) {
    console.error(err);
  }

  localStorage.removeItem("token");
};