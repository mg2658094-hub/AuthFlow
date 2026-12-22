import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const Verify = () => {
  const { token } = useParams();

  const [status, setStatus] = useState("Verifying your email...");
  const navigate = useNavigate();

  useEffect(() => {
    const verifyEmail = async () => {
      try {
        const res = await axios.post(
          "https://authflow-bgfc.onrender.com/user/verify",
          {},
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        if (res.data.success) {
          setStatus("✅ Email Verified Successfully!");

          setTimeout(() => {
            navigate("/login");
          }, 2000);
        } else {
          setStatus("❌ Invalid or Expired Verification Link");
        }
      } catch (error) {
        console.log(error);
        setStatus("❌ Email Verification Failed. Please Try Again.");
      }
    };

    verifyEmail();
  }, [token, navigate]);

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-linear-to-br from-[#0B1020] via-[#17152F] to-[#31205A]">
      <div className="flex min-h-screen items-center justify-center px-4">
        <div className="w-full max-w-md rounded-2xl border border-indigo-400/20 bg-[#1C1B35]/90 p-8 text-center shadow-2xl shadow-black/40 backdrop-blur-xl">
          <h2
            className={`text-xl font-semibold tracking-tight ${
              status === "Verifying your email..."
                ? "text-violet-200"
                : status === "Email Verified Successfully!"
                  ? "text-green-400"
                  : "text-red-400"
            }`}
          >
            {status}
          </h2>
        </div>
      </div>
    </div>
  );
};

export default Verify;
