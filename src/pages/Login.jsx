import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import useAuth from "../hooks/useAuth";

const Login = () => {
  const { loginUser, user, errorMsg } = useAuth();
  const navigate = useNavigate();
  const { register, handleSubmit } = useForm();

  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [shouldRedirect, setShouldRedirect] = useState(false);

  const onSubmit = async (data) => {
    setLoading(true);
    setSuccessMsg("");

    const res = await loginUser(data);

    setLoading(false);

    if (res.success) {
      setSuccessMsg("Login successful! Redirecting...");
      setShouldRedirect(true); // trigger redirect in useEffect
    } else if (res.message?.includes("not activated")) {
      setSuccessMsg(
        "Account not activated. Check your email for the activation link."
      );
    }
  };

  // Redirect after user state is set
  useEffect(() => {
    if (shouldRedirect && user) {
      navigate("/");
    }
  }, [shouldRedirect, user, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 px-4">
      <div className="card w-full max-w-md shadow-xl bg-base-100 border border-base-300">
        <div className="card-body">
          <h2 className="text-3xl font-bold text-primary text-center mb-4">
            Login
          </h2>

          {errorMsg && (
            <p className="text-error text-center mb-2">{errorMsg}</p>
          )}
          {successMsg && (
            <p className="text-success text-center mb-2">{successMsg}</p>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <input
              type="text"
              placeholder="Username"
              className="input input-bordered w-full"
              {...register("username", { required: "Username is required" })}
              disabled={loading}
            />
            <input
              type="password"
              placeholder="Password"
              className="input input-bordered w-full"
              {...register("password", { required: "Password is required" })}
              disabled={loading}
            />
            <button
              type="submit"
              className={`btn btn-primary w-full ${
                loading ? "opacity-50 cursor-not-allowed" : "hover:scale-105"
              } transition-transform`}
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          <p className="text-center text-sm mt-4">
            Forgot your password?{" "}
            <a href="/reset-password" className="text-black font-semibold">
              Reset here
            </a>
          </p>

          <p className="text-center text-sm mt-4">
            Do not have an account?{" "}
            <a href="/register" className="text-secondary font-semibold">
              Register
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
