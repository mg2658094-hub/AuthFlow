// import { Button } from "@/components/ui/button";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardFooter,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import useUser from "@/context/useUser";
// import axios from "axios";
// import { Eye, EyeOff, Loader2 } from "lucide-react";
// import { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { toast } from "sonner";

// const Login = () => {
//   const { setUser } = useUser();
//   const navigate = useNavigate();

//   const [showPassword, setShowPassword] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);

//   const [formData, setFormData] = useState({
//     email: "",
//     password: "",
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       setIsLoading(true);

//       const res = await axios.post(
//         "https://authflow-bgfc.onrender.com/user/login",
//         formData,
//         {
//           headers: {
//             "Content-Type": "application/json",
//           },
//         },
//       );

//       if (res.data.success) {
//         setUser(res.data.user);
//         navigate("/");
//         localStorage.setItem("accessToken", res.data.accessToken);
//         toast.success(res.data.message);
//       }
//     } catch (error) {
//       console.log("Login Error:", error);
//       console.log("Backend Response:", error.response?.data);

//       toast.error(error.response?.data?.message || "Something went wrong!");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="relative min-h-screen w-full overflow-hidden bg-linear-to-br from-[#0B1020] via-[#17152F] to-[#31205A]">
//       <div className="flex min-h-screen flex-col">
//         <div className="flex flex-1 items-center justify-center p-4 sm:p-6">
//           <div className="w-full max-w-md space-y-6">
//             <div className="space-y-2 text-center">
//               <h1 className="bg-linear-to-r from-violet-300 via-purple-200 to-indigo-300 bg-clip-text text-3xl font-bold tracking-tight text-transparent sm:text-4xl">
//                 Welcome Back to AuthFlow
//               </h1>

//               <p className="text-gray-300">
//                 Login to securely access your account.
//               </p>
//             </div>

//             <Card className="mx-auto w-full max-w-sm overflow-hidden rounded-2xl border border-indigo-400/20 bg-[#1C1B35]/90 text-white shadow-2xl shadow-black/40 backdrop-blur-xl">
//               <CardHeader className="items-center space-y-3 pb-6 text-center">
//                 <CardTitle className="text-2xl font-bold tracking-tight text-violet-200">
//                   Login
//                 </CardTitle>

//                 <CardDescription className="text-center leading-6 text-gray-400">
//                   Enter your account credentials to continue.
//                 </CardDescription>
//               </CardHeader>

//               <form onSubmit={handleSubmit}>
//                 <CardContent>
//                   <div className="flex flex-col gap-6">
//                     <div className="grid gap-2">
//                       <Label
//                         htmlFor="email"
//                         className="text-sm font-medium text-gray-200"
//                       >
//                         Email Address
//                       </Label>

//                       <Input
//                         id="email"
//                         type="email"
//                         name="email"
//                         value={formData.email}
//                         onChange={handleChange}
//                         placeholder="Enter your email address"
//                         className="h-11 rounded-xl border border-indigo-300/20 bg-[#292744] text-white placeholder:text-gray-500 focus-visible:border-violet-400 focus-visible:ring-violet-400/30"
//                         required
//                       />
//                     </div>

//                     <div className="grid gap-2">
//                       <div className="flex items-center justify-between">
//                         <Label
//                           htmlFor="password"
//                           className="text-sm font-medium text-gray-200"
//                         >
//                           Password
//                         </Label>

//                         <Link
//                           className="text-sm text-violet-300 transition-colors hover:text-violet-200"
//                           to="/forgot-password"
//                         >
//                           Forgot Password?
//                         </Link>
//                       </div>

//                       <div className="relative">
//                         <Input
//                           id="password"
//                           name="password"
//                           value={formData.password}
//                           onChange={handleChange}
//                           type={showPassword ? "text" : "password"}
//                           placeholder="Enter your password"
//                           className="h-11 rounded-xl border border-indigo-300/20 bg-[#292744] pr-12 text-white placeholder:text-gray-500 focus-visible:border-violet-400 focus-visible:ring-violet-400/30"
//                           required
//                         />

//                         <Button
//                           type="button"
//                           variant="ghost"
//                           size="sm"
//                           className="absolute right-0 top-0 h-full rounded-xl bg-transparent px-3 py-2 text-gray-400 hover:bg-violet-500/10 hover:text-violet-300"
//                           onClick={() => setShowPassword(!showPassword)}
//                           disabled={isLoading}
//                         >
//                           {showPassword ? (
//                             <EyeOff className="h-4 w-4 text-gray-300" />
//                           ) : (
//                             <Eye className="h-4 w-4 text-gray-300" />
//                           )}
//                         </Button>
//                       </div>
//                     </div>
//                   </div>
//                 </CardContent>

//                 <CardFooter className="flex w-full flex-col items-center justify-center border-0 bg-transparent px-6 pb-7 pt-7">
//                   <Button
//                     type="submit"
//                     disabled={isLoading}
//                     className="group relative isolate h-14 w-full overflow-hidden rounded-xl border-0 bg-linear-to-r from-violet-600 via-purple-500 to-sky-400 text-base font-bold text-white shadow-[0_0_15px_rgba(139,92,246,0.25)] transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:scale-[1.01] hover:from-violet-500 hover:via-fuchsia-500 hover:to-cyan-400 hover:shadow-[0_0_22px_rgba(139,92,246,0.4)] active:scale-[0.99] focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#1C1B35] disabled:cursor-not-allowed disabled:opacity-70 before:pointer-events-none before:absolute before:inset-0 before:-translate-x-full before:skew-x-[-20deg] before:bg-linear-to-r before:from-transparent before:via-white/20 before:to-transparent before:transition-transform before:duration-500 before:content-[''] hover:before:translate-x-full"
//                   >
//                     <span className="relative z-10 flex items-center justify-center gap-2">
//                       {isLoading ? (
//                         <>
//                           <Loader2 className="h-5 w-5 animate-spin" />
//                           Logging in...
//                         </>
//                       ) : (
//                         "Login"
//                       )}
//                     </span>
//                   </Button>

//                   <p className="mt-5 text-sm text-gray-400">
//                     New to AuthFlow?{" "}
//                     <Link
//                       to="/signup"
//                       className="font-medium text-violet-300 transition-colors hover:text-violet-200"
//                     >
//                       Create an Account
//                     </Link>
//                   </p>
//                 </CardFooter>
//               </form>
//             </Card>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import useUser from "@/context/useUser";
import axios from "axios";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";

const Login = () => {
  const { setUser } = useUser();
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Resend verification states
  const [isResending, setIsResending] = useState(false);
  const [canResendVerification, setCanResendVerification] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Login function
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setIsLoading(true);

      const res = await axios.post(
        "https://authflow-bgfc.onrender.com/user/login",
        formData,
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      );

      if (res.data.success) {
        setUser(res.data.user);
        localStorage.setItem("accessToken", res.data.accessToken);

        toast.success(res.data.message);
        navigate("/");
      }
    } catch (error) {
      console.log("Login Error:", error);
      console.log("Backend Response:", error.response?.data);

      const errorData = error.response?.data;

      // Show resend button when email is not verified
      if (errorData?.canResendVerification) {
        setCanResendVerification(true);
      } else {
        setCanResendVerification(false);
      }

      toast.error(errorData?.message || "Something went wrong!");
    } finally {
      setIsLoading(false);
    }
  };

  // Resend verification email function
  const handleResendVerification = async () => {
    try {
      setIsResending(true);

      const res = await axios.post(
        "https://authflow-bgfc.onrender.com/user/resend-verification",
        {
          email: formData.email,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      );

      if (res.data.success) {
        toast.success(res.data.message);
        setCanResendVerification(false);
      }
    } catch (error) {
      console.log("Resend Verification Error:", error);

      toast.error(
        error.response?.data?.message || "Unable to resend verification email.",
      );
    } finally {
      setIsResending(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-linear-to-br from-[#0B1020] via-[#17152F] to-[#31205A]">
      <div className="flex min-h-screen flex-col">
        <div className="flex flex-1 items-center justify-center p-4 sm:p-6">
          <div className="w-full max-w-md space-y-6">
            <div className="space-y-2 text-center">
              <h1 className="bg-linear-to-r from-violet-300 via-purple-200 to-indigo-300 bg-clip-text text-3xl font-bold tracking-tight text-transparent sm:text-4xl">
                Welcome Back to AuthFlow
              </h1>

              <p className="text-gray-300">
                Login to securely access your account.
              </p>
            </div>

            <Card className="mx-auto w-full max-w-sm overflow-hidden rounded-2xl border border-indigo-400/20 bg-[#1C1B35]/90 text-white shadow-2xl shadow-black/40 backdrop-blur-xl">
              <CardHeader className="items-center space-y-3 pb-6 text-center">
                <CardTitle className="text-2xl font-bold tracking-tight text-violet-200">
                  Login
                </CardTitle>

                <CardDescription className="text-center leading-6 text-gray-400">
                  Enter your account credentials to continue.
                </CardDescription>
              </CardHeader>

              <form onSubmit={handleSubmit}>
                <CardContent>
                  <div className="flex flex-col gap-6">
                    <div className="grid gap-2">
                      <Label
                        htmlFor="email"
                        className="text-sm font-medium text-gray-200"
                      >
                        Email Address
                      </Label>

                      <Input
                        id="email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email address"
                        className="h-11 rounded-xl border border-indigo-300/20 bg-[#292744] text-white placeholder:text-gray-500 focus-visible:border-violet-400 focus-visible:ring-violet-400/30"
                        required
                      />
                    </div>

                    <div className="grid gap-2">
                      <div className="flex items-center justify-between">
                        <Label
                          htmlFor="password"
                          className="text-sm font-medium text-gray-200"
                        >
                          Password
                        </Label>

                        <Link
                          className="text-sm text-violet-300 transition-colors hover:text-violet-200"
                          to="/forgot-password"
                        >
                          Forgot Password?
                        </Link>
                      </div>

                      <div className="relative">
                        <Input
                          id="password"
                          name="password"
                          value={formData.password}
                          onChange={handleChange}
                          type={showPassword ? "text" : "password"}
                          placeholder="Enter your password"
                          className="h-11 rounded-xl border border-indigo-300/20 bg-[#292744] pr-12 text-white placeholder:text-gray-500 focus-visible:border-violet-400 focus-visible:ring-violet-400/30"
                          required
                        />

                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="absolute right-0 top-0 h-full rounded-xl bg-transparent px-3 py-2 text-gray-400 hover:bg-violet-500/10 hover:text-violet-300"
                          onClick={() => setShowPassword(!showPassword)}
                          disabled={isLoading}
                        >
                          {showPassword ? (
                            <EyeOff className="h-4 w-4 text-gray-300" />
                          ) : (
                            <Eye className="h-4 w-4 text-gray-300" />
                          )}
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>

                <CardFooter className="flex w-full flex-col items-center justify-center border-0 bg-transparent px-6 pb-7 pt-7">
                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="group relative isolate h-14 w-full overflow-hidden rounded-xl border-0 bg-linear-to-r from-violet-600 via-purple-500 to-sky-400 text-base font-bold text-white shadow-[0_0_15px_rgba(139,92,246,0.25)] transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:scale-[1.01] hover:from-violet-500 hover:via-fuchsia-500 hover:to-cyan-400 hover:shadow-[0_0_22px_rgba(139,92,246,0.4)] active:scale-[0.99] focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#1C1B35] disabled:cursor-not-allowed disabled:opacity-70 before:pointer-events-none before:absolute before:inset-0 before:-translate-x-full before:skew-x-[-20deg] before:bg-linear-to-r before:from-transparent before:via-white/20 before:to-transparent before:transition-transform before:duration-500 before:content-[''] hover:before:translate-x-full"
                  >
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      {isLoading ? (
                        <>
                          <Loader2 className="h-5 w-5 animate-spin" />
                          Logging in...
                        </>
                      ) : (
                        "Login"
                      )}
                    </span>
                  </Button>

                  {/* Resend Verification Email */}
                  {canResendVerification && (
                    <div className="mt-5 w-full space-y-3 text-center">
                      <p className="text-sm text-amber-300">
                        Your email is not verified. Please verify your email to
                        continue.
                      </p>

                      <Button
                        type="button"
                        variant="outline"
                        disabled={isResending || !formData.email}
                        onClick={handleResendVerification}
                        className="h-11 w-full rounded-xl border-violet-400/40 bg-violet-500/10 text-violet-200 hover:bg-violet-500/20 hover:text-white"
                      >
                        {isResending ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Sending verification email...
                          </>
                        ) : (
                          "Resend Verification Email"
                        )}
                      </Button>
                    </div>
                  )}

                  <p className="mt-5 text-sm text-gray-400">
                    New to AuthFlow?{" "}
                    <Link
                      to="/signup"
                      className="font-medium text-violet-300 transition-colors hover:text-violet-200"
                    >
                      Create an Account
                    </Link>
                  </p>
                </CardFooter>
              </form>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
