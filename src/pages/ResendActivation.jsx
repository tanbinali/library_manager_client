import { useForm } from "react-hook-form";
import { useState } from "react";
import apiClient from "../services/api-client";

const ResendActivation = () => {
  const { register, handleSubmit, reset } = useForm();
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (data) => {
    setLoading(true);
    setMessage("");
    setError("");
    try {
      await apiClient.post("/auth/users/resend_activation/", data);
      setMessage("Activation email resent! Check your inbox.");
      reset();
    } catch {
      setError("Failed to resend activation email. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 px-6">
      <div className="card bg-base-100 shadow-xl p-6 w-full max-w-md">
        <h2 className="card-title text-primary mb-4">Resend Activation</h2>

        {message && <p className="text-success mb-2">{message}</p>}
        {error && <p className="text-error mb-2">{error}</p>}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-2">
          <input
            type="email"
            placeholder="Email"
            className="input input-bordered w-full"
            {...register("email", { required: "Email is required" })}
          />
          <button
            type="submit"
            className={`btn btn-primary w-full ${
              loading ? "btn-disabled" : ""
            }`}
            disabled={loading}
          >
            {loading ? "Resending..." : "Resend"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ResendActivation;
