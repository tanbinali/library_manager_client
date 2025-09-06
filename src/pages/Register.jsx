import { useForm } from "react-hook-form";
import { useState } from "react";
import { Link } from "react-router-dom";
import useAuth from "../hooks/useAuth";

const Register = () => {
  const { registerUser, errorMsg } = useAuth();
  const [successMsg, setSuccessMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    setLoading(true);
    setSuccessMsg("");
    try {
      const res = await registerUser(data);
      if (res.success) {
        setSuccessMsg(
          res.message ||
            "Registration successful! Check your email for activation link."
        );
      }
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 px-4">
      <div className="card w-full max-w-md shadow-xl bg-base-100">
        <div className="card-body">
          <h2 className="card-title text-primary">Register</h2>

          {/* Global messages */}
          {errorMsg && <p className="text-error mb-2">{errorMsg}</p>}
          {successMsg && <p className="text-success mb-2">{successMsg}</p>}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Username */}
            <input
              type="text"
              placeholder="Username"
              className="input input-bordered w-full"
              {...register("username", {
                required: "Username is required",
                pattern: {
                  value: /^[\w.@+-]+$/,
                  message: "Invalid characters in username",
                },
                maxLength: { value: 150, message: "Max 150 characters" },
              })}
            />
            {errors.username && (
              <p className="text-error text-sm">{errors.username.message}</p>
            )}

            {/* First Name */}
            <input
              type="text"
              placeholder="First Name"
              className="input input-bordered w-full"
              {...register("first_name", { maxLength: 150 })}
            />
            {errors.first_name && (
              <p className="text-error text-sm">{errors.first_name.message}</p>
            )}

            {/* Last Name */}
            <input
              type="text"
              placeholder="Last Name"
              className="input input-bordered w-full"
              {...register("last_name", { maxLength: 150 })}
            />
            {errors.last_name && (
              <p className="text-error text-sm">{errors.last_name.message}</p>
            )}

            {/* Email */}
            <input
              type="email"
              placeholder="Email"
              className="input input-bordered w-full"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^@ ]+@[^@ ]+\.[^@ .]{2,}$/,
                  message: "Invalid email address",
                },
              })}
            />
            {errors.email && (
              <p className="text-error text-sm">{errors.email.message}</p>
            )}

            {/* Password */}
            <input
              type="password"
              placeholder="Password"
              className="input input-bordered w-full"
              {...register("password", {
                required: "Password is required",
                minLength: { value: 1, message: "Password cannot be empty" },
              })}
            />
            {errors.password && (
              <p className="text-error text-sm">{errors.password.message}</p>
            )}

            {/* Submit */}
            <button
              type="submit"
              className={`btn btn-primary w-full ${
                loading ? "btn-disabled" : ""
              }`}
              disabled={loading}
            >
              {loading ? "Registering..." : "Register"}
            </button>
          </form>

          {/* Link to Resend Activation page */}
          <p className="mt-4 text-sm text-silk-primary hover:text-silk-accent hover:underline">
            Didn&apos;t receive an activation email?{" "}
            <Link to="/resend-activation" className="font-medium">
              Resend here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
