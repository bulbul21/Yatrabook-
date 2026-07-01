import Cookies from "universal-cookie";

const cookies = new Cookies();

export const setAuthToken = (token) => {
  cookies.set("authToken", token, { path: "/" });
};

export const getAuthToken = () => {
  return cookies.get("authToken");
};

export const isAuthenticated = () => {
  return !!(getAuthToken());
};

export const removeAuthToken = () => {
  cookies.remove("authToken", { path: "/" });
};