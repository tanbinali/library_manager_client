import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import authApiClient from "../services/auth-api-client";

const Activate = () => {
  const { uid, token } = useParams();
  const [status, setStatus] = useState("Activating...");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const activateAccount = async () => {
      try {
        setLoading(true);
        await authApiClient.post("/auth/users/activation/", { uid, token });
        setStatus("Account activated successfully! You can now login.");
        setError("");
      } catch (err) {
        setError(
          err.response?.data?.detail ||
            "Activation failed. Please check your link or try again."
        );
        setStatus("");
        console.log(err.response || err);
      } finally {
        setLoading(false);
      }
    };
    activateAccount();
  }, [uid, token]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 px-6">
      <div className="card bg-base-100 shadow-xl p-6 text-center w-full max-w-md">
        {loading && <p className="text-primary text-lg">{status}</p>}
        {!loading && status && <p className="text-success text-lg">{status}</p>}
        {!loading && error && <p className="text-error text-lg">{error}</p>}
        {!loading && (
          <Link to="/login" className="btn btn-primary mt-4 w-full">
            Go to Login
          </Link>
        )}
      </div>
    </div>
  );
};

export default Activate;
