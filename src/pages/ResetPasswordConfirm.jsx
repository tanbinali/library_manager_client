import { useForm } from "react-hook-form";
import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import apiClient from "../services/api-client";

const ResetPasswordConfirm = () => {
  const { uid, token } = useParams();
  const navigate = useNavigate();
  const { register, handleSubmit, reset } = useForm();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(""); // for success or error messages
  const [error, setError] = useState("");

  const onSubmit = async (data) => {
    setLoading(true);
    setMessage("");
    setError("");

    try {
      await apiClient.post("/auth/users/reset_password_confirm/", {
        uid,
        token,
        new_password: data.new_password,
      });

      setMessage("Password reset successful! Redirecting to login...");
      reset(); // clear input field

      setTimeout(() => navigate("/login"), 2000); // redirect after 2s
    } catch (err) {
      setError("Failed to reset password. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 px-6">
      <div className="card bg-base-100 shadow-xl p-6 w-full max-w-md">
        <h2 className="card-title text-primary mb-4">Set New Password</h2>

        {/* Show messages */}
        {message && <p className="text-success mb-2">{message}</p>}
        {error && <p className="text-error mb-2">{error}</p>}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-2">
          <input
            type="password"
            placeholder="New Password"
            className="input input-bordered w-full"
            {...register("new_password", {
              required: "New password is required",
            })}
            disabled={loading}
          />
          <button
            type="submit"
            className={`btn btn-primary w-full ${
              loading ? "opacity-50 cursor-not-allowed" : ""
            }`}
            disabled={loading}
          >
            {loading ? "Resetting..." : "Reset Password"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ResetPasswordConfirm;
