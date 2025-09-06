import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import useAuth from "../hooks/useAuth";

const Profile = () => {
  const { user, updateUserProfile, errorMsg } = useAuth();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    if (user) {
      reset({
        first_name: user.first_name || "",
        last_name: user.last_name || "",
        email: user.email || "",
      });
    }
  }, [user, reset]);

  const onSubmit = async (data) => {
    setLoading(true);
    setSuccessMsg("");
    try {
      const profileRes = await updateUserProfile({
        first_name: data.first_name,
        last_name: data.last_name,
      });

      if (!profileRes.success) return;

      setSuccessMsg("Profile updated successfully!");
      setIsEditing(false);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    reset({
      first_name: user.first_name,
      last_name: user.last_name,
      email: user.email,
    });
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-base-200">
        <div className="animate-pulse w-full max-w-2xl space-y-4">
          <div className="h-8 bg-base-300 rounded w-1/3 mx-auto"></div>
          <div className="h-64 bg-base-300 rounded"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200 py-16 px-4">
      <div className="max-w-2xl mx-auto bg-base-100 rounded-xl shadow-lg border border-base-300 overflow-hidden">
        {/* Gradient Header */}
        <div className="bg-gradient-to-r from-primary to-secondary p-6">
          <h2 className="text-3xl font-bold text-white text-center">
            My Profile
          </h2>
        </div>

        <div className="p-6 space-y-4">
          {/* Success & Error messages */}
          {errorMsg && <div className="alert alert-error">{errorMsg}</div>}
          {successMsg && (
            <div className="alert alert-success">{successMsg}</div>
          )}

          {!isEditing ? (
            <div className="space-y-4 text-gray-700">
              <div className="flex justify-between border-b pb-2">
                <span className="font-semibold">First Name:</span>
                <span>{user.first_name}</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="font-semibold">Last Name:</span>
                <span>{user.last_name}</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="font-semibold">Email:</span>
                <span>{user.email}</span>
              </div>

              <div className="flex flex-col gap-4 mt-6">
                <button
                  className="btn btn-primary w-full"
                  onClick={() => setIsEditing(true)}
                >
                  Edit Profile
                </button>
                <button
                  className="btn btn-secondary w-full"
                  onClick={() => navigate("/reset-password")}
                >
                  Reset Password
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="label">
                  <span className="label-text font-semibold">First Name</span>
                </label>
                <input
                  type="text"
                  placeholder="First Name"
                  className={`input input-bordered w-full ${
                    errors.first_name ? "input-error" : ""
                  }`}
                  {...register("first_name", {
                    required: "First name is required",
                  })}
                />
                {errors.first_name && (
                  <p className="text-error mt-1 text-sm">
                    {errors.first_name.message}
                  </p>
                )}
              </div>

              <div>
                <label className="label">
                  <span className="label-text font-semibold">Last Name</span>
                </label>
                <input
                  type="text"
                  placeholder="Last Name"
                  className={`input input-bordered w-full ${
                    errors.last_name ? "input-error" : ""
                  }`}
                  {...register("last_name", {
                    required: "Last name is required",
                  })}
                />
                {errors.last_name && (
                  <p className="text-error mt-1 text-sm">
                    {errors.last_name.message}
                  </p>
                )}
              </div>

              <div>
                <label className="label">
                  <span className="label-text font-semibold">Email</span>
                </label>
                <input
                  type="email"
                  placeholder="Email"
                  className="input input-bordered w-full bg-base-200 cursor-not-allowed"
                  {...register("email")}
                  disabled
                />
              </div>

              <div className="flex gap-4 mt-4">
                <button
                  type="submit"
                  className="btn btn-primary flex-1"
                  disabled={loading}
                >
                  {loading ? "Updating..." : "Update Profile"}
                </button>
                <button
                  type="button"
                  className="btn btn-outline flex-1"
                  onClick={handleCancel}
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
