// src/pages/SignOut.jsx
import { useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router";
import showPopup from "../util/showPopup";

export function SignOut() {
  const { setToken } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    setToken(null);
    showPopup("Logged out", "success");
    navigate("/");
  }, [setToken, navigate]);

  return null;
}

export default SignOut;
