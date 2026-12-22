import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import axios from "axios";
import { CheckCircle, Loader2 } from "lucide-react";
import { useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

const VerifyOTP = () => {
  const [isVerified, setIsVerified] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [isLoading, setIsLoading] = useState(false);

  const inputRefs = useRef([]);
  const { email } = useParams();
  const navigate = useNavigate();

  // Handle OTP input
  const handleChange = (index, value) => {
    if (!/^\d?$/.test(value)) return;

    const updatedOtp = [...otp];
    updatedOtp[index] = value;

    setOtp(updatedOtp);
    setError("");

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  // Verify OTP
  const handleVerify = async () => {
    const finalOtp = otp.join("");

    if (finalOtp.length !== 6) {
      setError("Please enter all 6 digits.");
      return;
    }

    try {
      setIsLoading(true);
      setError("");

      const res = await axios.post(
        `https://authflow-bgfc.onrender.com/user/verify-otp/${email}`,
        { otp: finalOtp },
      );

      setSuccessMessage(res.data.message);
      setIsVerified(true);

      setTimeout(() => {
        navigate(`/change-password/${email}`);
      }, 10000);
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Unable to verify the code. Please try again.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Clear OTP
  const clearOtp = () => {
    setOtp(["", "", "", "", "", ""]);
    setError("");
    setSuccessMessage("");
    inputRefs.current[0]?.focus();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[linear-gradient(to_bottom_right,#020617,#0f172a,#2e1065)] px-4 py-10">
      <div className="w-full max-w-md space-y-6">
        {/* Heading */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold tracking-tight text-white">
            Verify Your Email
          </h1>

          <p className="text-sm text-slate-400">
            We've sent a 6-digit verification code to your email address.
          </p>
        </div>

        <Card className="border border-white/10 bg-slate-900/80 shadow-2xl backdrop-blur-xl rounded-2xl">
          <CardHeader className="space-y-2">
            <CardTitle className="text-center text-2xl font-semibold text-white">
              Enter Verification Code
            </CardTitle>

            <CardDescription className="text-center text-slate-400">
              Enter the code sent to{" "}
              <span className="font-medium text-violet-300">{email}</span>
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {successMessage && (
              <Alert className="border-green-500/30 bg-green-500/10 text-green-400">
                <CheckCircle className="h-4 w-4" />
                <AlertDescription>{successMessage}</AlertDescription>
              </Alert>
            )}

            {isVerified ? (
              <div className="flex flex-col items-center justify-center space-y-4 py-6">
                <CheckCircle className="h-12 w-12 text-green-500" />

                <h3 className="text-lg font-semibold text-white">
                  Verification Successful!
                </h3>

                <p className="text-center text-sm text-slate-400">
                  Your email has been verified. Redirecting you to reset your
                  password...
                </p>

                <Loader2 className="h-5 w-5 animate-spin text-violet-400" />
              </div>
            ) : (
              <>
                <div className="flex justify-between gap-2">
                  {otp.map((digit, index) => (
                    <Input
                      key={index}
                      type="text"
                      inputMode="numeric"
                      value={digit}
                      onChange={(e) => handleChange(index, e.target.value)}
                      maxLength={1}
                      ref={(el) => (inputRefs.current[index] = el)}
                      className="h-12 w-12 border-white/10 bg-slate-800 text-center text-xl font-bold text-white focus-visible:ring-violet-500"
                    />
                  ))}
                </div>

                <Button
                  onClick={handleVerify}
                  disabled={isLoading || otp.some((digit) => digit === "")}
                  className="w-full bg-violet-600 text-white hover:bg-violet-700"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Verifying...
                    </>
                  ) : (
                    "Verify & Continue"
                  )}
                </Button>

                <Button
                  variant="outline"
                  onClick={clearOtp}
                  className="w-full border-white/10 bg-transparent text-white hover:bg-slate-800"
                  disabled={isLoading || isVerified}
                >
                  Clear OTP
                </Button>
              </>
            )}
          </CardContent>

          <CardFooter className="flex justify-center border-0 bg-transparent pb-6">
            <p className="text-sm text-slate-400">
              Incorrect email address?{" "}
              <Link
                to="/forgot-password"
                className="font-medium text-violet-300 transition-colors hover:text-violet-200"
              >
                Go back
              </Link>
            </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
};

export default VerifyOTP;
