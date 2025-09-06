import { useState, useEffect, useCallback } from "react";
import authApiClient from "../services/auth-api-client";

const useAuth = () => {
  const [authTokens, setAuthTokens] = useState(() => {
    return JSON.parse(localStorage.getItem("authTokens")) || null;
  });
  const [user, setUser] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");

  // --- Fetch user profile ---
  const fetchUserProfile = useCallback(
    async (tokens = authTokens) => {
      if (!tokens?.access) return null;
      try {
        const res = await authApiClient.get("/auth/users/me/", {
          headers: { Authorization: `JWT ${tokens.access}` },
        });
        setUser(res.data);
        return res.data;
      } catch (err) {
        console.error("Fetch user error:", err);
        setUser(null);
        return null;
      }
    },
    [authTokens]
  );

  // --- Restore user on mount if tokens exist ---
  useEffect(() => {
    if (authTokens && !user) {
      fetchUserProfile();
    }
  }, [authTokens, user, fetchUserProfile]);

  // --- API Error Handler ---
  const handleAPIError = (error, defaultMsg = "Something went wrong") => {
    console.error(error);
    const msg = error.response?.data
      ? Object.values(error.response.data).flat().join("\n")
      : defaultMsg;
    setErrorMsg(msg);
    return { success: false, message: msg };
  };

  // --- Auth Functions ---
  const loginUser = async ({ username, password }) => {
    setErrorMsg("");
    try {
      const res = await authApiClient.post("/auth/jwt/create/", {
        username,
        password,
      });

      setAuthTokens(res.data);
      localStorage.setItem("authTokens", JSON.stringify(res.data));

      // Fetch user immediately after login
      await fetchUserProfile(res.data);

      return { success: true };
    } catch (err) {
      return handleAPIError(err, "Invalid username or password");
    }
  };

  const logoutUser = () => {
    setAuthTokens(null);
    setUser(null);
    localStorage.removeItem("authTokens");
  };

  const registerUser = async (userData) => {
    setErrorMsg("");
    try {
      await authApiClient.post("/auth/users/", userData);
      return {
        success: true,
        message:
          "Registration successful. Check your email to activate your account.",
      };
    } catch (err) {
      return handleAPIError(err, "Registration failed");
    }
  };

  const updateUserProfile = async (data) => {
    setErrorMsg("");
    const payload = Object.fromEntries(
      Object.entries(data).filter(([, value]) => value !== "")
    );
    try {
      await authApiClient.patch("/auth/users/me/", payload, {
        headers: { Authorization: `JWT ${authTokens.access}` },
      });
      await fetchUserProfile();
      return { success: true };
    } catch (err) {
      return handleAPIError(err);
    }
  };

  const activateUser = async (uid, token) => {
    setErrorMsg("");
    try {
      await authApiClient.post("/auth/users/activation/", { uid, token });
      return { success: true };
    } catch (err) {
      return handleAPIError(err);
    }
  };

  const resendActivation = async (email) => {
    setErrorMsg("");
    try {
      await authApiClient.post("/auth/users/resend_activation/", { email });
      return { success: true };
    } catch (err) {
      return handleAPIError(err);
    }
  };

  const resetPassword = async (email) => {
    setErrorMsg("");
    try {
      await authApiClient.post("/auth/users/reset_password/", { email });
      return { success: true };
    } catch (err) {
      return handleAPIError(err);
    }
  };

  const resetPasswordConfirm = async (
    uid,
    token,
    new_password,
    re_new_password
  ) => {
    setErrorMsg("");
    try {
      await authApiClient.post("/auth/users/reset_password_confirm/", {
        uid,
        token,
        new_password,
        re_new_password,
      });
      return { success: true };
    } catch (err) {
      return handleAPIError(err);
    }
  };

  return {
    user,
    authTokens,
    errorMsg,
    loginUser,
    logoutUser,
    registerUser,
    updateUserProfile,
    activateUser,
    resendActivation,
    resetPassword,
    resetPasswordConfirm,
    fetchUserProfile,
  };
};

export default useAuth;
