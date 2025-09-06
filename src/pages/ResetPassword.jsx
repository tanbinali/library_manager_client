import { useForm } from "react-hook-form";
import { useState } from "react";
import apiClient from "../services/api-client";

const ResetPassword = () => {
  const { register, handleSubmit } = useForm();
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false); // New loading state

  const onSubmit = async (data) => {
    setLoading(true);
    setMessage("");
    try {
      await apiClient.post("/auth/users/reset_password/", data);
      setMessage("Password reset email sent! Check your inbox.");
    } catch {
      setMessage("Failed to send password reset email.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 px-6">
      <div className="card bg-base-100 shadow-xl p-6 w-full max-w-md">
        <h2 className="card-title text-primary mb-4">Reset Password</h2>
        {message && <p className="text-secondary">{message}</p>}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-2">
          <input
            type="email"
            placeholder="Email"
            className="input input-bordered w-full"
            {...register("email", { required: true })}
            disabled={loading} // Disable input while loading
          />
          <button
            type="submit"
            className={`btn btn-primary w-full ${
              loading ? "opacity-50 cursor-not-allowed" : ""
            }`}
            disabled={loading} // Disable button while loading
          >
            {loading ? "Sending..." : "Send Reset Email"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ResetPassword;
