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
import { CheckCircle, Loader2, LockKeyhole } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

const ChangePassword = () => {
  const { email } = useParams();

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const navigate = useNavigate();

  // Handle Change Password
  const handleChangePassword = async () => {
    setError("");
    setSuccess("");

    if (!newPassword || !confirmPassword) {
      setError("Please fill in all fields.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match. Please try again.");
      return;
    }

    try {
      setIsLoading(true);

      const res = await axios.post(
        `https://authflow-bgfc.onrender.com/user/change-password/${email}`,
        {
          newPassword,
          confirmPassword,
        },
      );

      setSuccess(res.data.message);

      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Something went wrong. Please try again.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[linear-gradient(to_bottom_right,#020617,#0f172a,#2e1065)] px-4 py-10">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold tracking-tight text-white">
            Reset Your Password
          </h1>

          <p className="text-sm text-slate-400">
            Create a new password to secure your account.
          </p>
        </div>

        <Card className="border border-white/10 bg-slate-900/80 shadow-2xl backdrop-blur-xl rounded-2xl">
          <CardHeader className="space-y-2">
            <div className="flex justify-center mb-2">
              <div className="rounded-full bg-violet-500/10 p-3">
                <LockKeyhole className="h-7 w-7 text-violet-400" />
              </div>
            </div>

            <CardTitle className="text-center text-2xl font-semibold text-white">
              Create New Password
            </CardTitle>

            <CardDescription className="text-center text-slate-400">
              Enter a new password for{" "}
              <span className="font-medium text-violet-300">{email}</span>
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-5">
            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {success && (
              <Alert className="border-green-500/30 bg-green-500/10 text-green-400">
                <CheckCircle className="h-4 w-4" />
                <AlertDescription>{success}</AlertDescription>
              </Alert>
            )}

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">
                New Password
              </label>

              <Input
                type="password"
                placeholder="Enter new password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="border-white/10 bg-slate-800 text-white placeholder:text-slate-500 focus-visible:ring-violet-500"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">
                Confirm Password
              </label>

              <Input
                type="password"
                placeholder="Re-enter new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="border-white/10 bg-slate-800 text-white placeholder:text-slate-500 focus-visible:ring-violet-500"
              />
            </div>

            <Button
              className="w-full bg-violet-600 text-white hover:bg-violet-700"
              disabled={isLoading}
              onClick={handleChangePassword}
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Updating Password...
                </>
              ) : (
                "Update Password"
              )}
            </Button>
          </CardContent>

          <CardFooter className="flex justify-center border-0 bg-transparent pb-6">
            <p className="text-sm text-slate-400">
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
  );
};

export default ChangePassword;
