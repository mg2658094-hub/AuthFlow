import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Loader2, CheckCircle } from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";

import { Alert, AlertDescription } from "@/components/ui/alert";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

import axios from "axios";
import { toast } from "sonner";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const navigate = useNavigate();

  const handleForgotPassword = async (e) => {
    e.preventDefault();

    try {
      setIsLoading(true);
      setError("");

      const res = await axios.post(
        "https://authflow-bgfc.onrender.com/user/forgot-password",
        {
          email,
        },
      );

      if (res.data.success) {
        navigate(`/verify-otp/${email}`);
        toast.success(res.data.message);
        setEmail("");
      }
    } catch (error) {
      console.log(error);

      setError(
        error.response?.data?.message ||
          "Something went wrong. Please try again.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-linear-to-br from-[#0B1020] via-[#17152F] to-[#31205A]">
      <div className="flex min-h-screen flex-col">
        <div className="flex flex-1 items-center justify-center p-4 sm:p-6">
          <div className="w-full max-w-md space-y-6">
            <div className="space-y-2 text-center">
              <h1 className="bg-linear-to-r from-violet-300 via-purple-200 to-indigo-300 bg-clip-text text-3xl font-bold tracking-tight text-transparent sm:text-4xl">
                Forgot Password
              </h1>

              <p className="text-sm text-gray-300">
                Enter your email address to receive a password reset link
              </p>
            </div>

            <Card className="mx-auto w-full max-w-sm overflow-hidden rounded-2xl border border-indigo-400/20 bg-[#1C1B35]/90 text-white shadow-2xl shadow-black/40 backdrop-blur-xl">
              <CardHeader className="items-center space-y-3 pb-6 text-center">
                <CardTitle className="text-2xl font-bold tracking-tight text-violet-200">
                  Reset Password
                </CardTitle>

                <CardDescription className="text-center leading-6 text-gray-400">
                  {isSubmitted
                    ? "Check your email for reset instructions"
                    : "Enter your registered email address below."}
                </CardDescription>
              </CardHeader>

              <CardContent>
                {error && (
                  <Alert className="mb-4 border-red-500/30 bg-red-500/10 text-red-300">
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}

                {isSubmitted ? (
                  <div className="flex flex-col items-center gap-4 py-4 text-center">
                    <div className="rounded-full bg-green-500/10 p-3">
                      <CheckCircle className="h-8 w-8 text-green-400" />
                    </div>

                    <h3 className="text-lg font-semibold text-green-300">
                      Check your inbox
                    </h3>

                    <p className="text-sm text-gray-400">
                      We have sent a password reset link to{" "}
                      <span className="font-medium text-violet-300">
                        {email}
                      </span>
                    </p>

                    <p className="text-sm text-gray-400">
                      If you don't see the email, check your spam folder or{" "}
                      <button
                        type="button"
                        className="font-medium text-violet-300 transition-colors hover:text-violet-200"
                        onClick={() => setIsSubmitted(false)}
                      >
                        try again
                      </button>
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleForgotPassword} className="space-y-5">
                    <div className="space-y-2">
                      <Label
                        htmlFor="email"
                        className="text-sm font-medium text-gray-200"
                      >
                        Email Address
                      </Label>

                      <Input
                        id="email"
                        type="email"
                        placeholder="Enter your email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        disabled={isLoading}
                        autoComplete="email"
                        className="h-11 rounded-xl border border-indigo-300/20 bg-[#292744] text-white placeholder:text-gray-500 focus-visible:border-violet-400 focus-visible:ring-violet-400/30"
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={isLoading}
                      className="group relative isolate h-14 w-full overflow-hidden rounded-xl border-0 bg-linear-to-r from-violet-600 via-purple-500 to-sky-400 text-base font-bold text-white shadow-[0_0_15px_rgba(139,92,246,0.25)] transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:scale-[1.01] hover:from-violet-500 hover:via-fuchsia-500 hover:to-cyan-400 hover:shadow-[0_0_22px_rgba(139,92,246,0.4)] active:scale-[0.99] focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#1C1B35] disabled:cursor-not-allowed disabled:opacity-70 before:pointer-events-none before:absolute before:inset-0 before:-translate-x-full before:skew-x-[-20deg] before:bg-linear-to-r before:from-transparent before:via-white/20 before:to-transparent before:transition-transform before:duration-500 before:content-[''] hover:before:translate-x-full"
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                          Sending reset link...
                        </>
                      ) : (
                        "Send Reset Link"
                      )}
                    </Button>
                  </form>
                )}
              </CardContent>

              <CardFooter className="flex w-full items-center justify-center border-0 bg-transparent px-6 pb-7 pt-7">
                <p className="text-sm text-gray-400">
                  Remember your password?{" "}
                  <Link
                    to="/login"
                    className="font-medium text-violet-300 transition-colors hover:text-violet-200"
                  >
                    Login
                  </Link>
                </p>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
