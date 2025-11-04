import { Outlet, Navigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import showPopup from "./showPopup.js";

const ProtectedRoutes = () => {
  const { token } = useAuth();

  if (!token || token === "no") {
    showPopup("Please sign up first!", "error");
    return <Navigate to="/signup" />;
  }

  return <Outlet />;
};

export default ProtectedRoutes;
