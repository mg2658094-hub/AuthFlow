import { MailCheck } from "lucide-react";

const VerifyEmail = () => {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-linear-to-br from-[#0B1020] via-[#17152F] to-[#31205A]">
      <div className="flex min-h-screen items-center justify-center px-4">
        <div className="w-full max-w-md rounded-2xl border border-indigo-400/20 bg-[#1C1B35]/90 p-8 text-center text-white shadow-2xl shadow-black/40 backdrop-blur-xl">
          <div className="mb-5 flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-green-400/20 bg-green-400/10">
              <MailCheck
                size={34}
                strokeWidth={1.8}
                className="text-green-400"
              />
            </div>
          </div>

          <h2 className="mb-4 bg-linear-to-r from-violet-300 via-purple-200 to-indigo-300 bg-clip-text text-2xl font-bold tracking-tight text-transparent">
            Check Your Email
          </h2>

          <p className="text-sm leading-6 text-gray-300">
            We’ve sent you a verification link. Please check your inbox to
            verify your email address.
          </p>
        </div>
      </div>
    </div>
  );
};

export default VerifyEmail;
