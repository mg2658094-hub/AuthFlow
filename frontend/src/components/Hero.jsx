import { ShieldCheck, CheckCircle2, Sparkles, LockKeyhole } from "lucide-react";
import useUser from "@/context/useUser";

const Hero = () => {
  const { user } = useUser();

  const username = user?.username?.replaceAll("_", " ") || "User";

  return (
    <main className="relative flex h-[calc(100dvh-64px)] min-h-0 items-center justify-center overflow-hidden bg-slate-950 px-4 py-3 sm:px-5">
      <div className="pointer-events-none absolute -left-40 top-0 h-80 w-80 rounded-full bg-violet-600/10 blur-3xl" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-indigo-600/10 blur-3xl" />

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "45px 45px",
        }}
      />

      <section className="relative z-10 mx-auto w-full max-w-3xl">
        <div className="rounded-3xl border border-white/10 bg-white/3 px-5 py-7 shadow-2xl shadow-black/30 backdrop-blur-xl sm:px-10 sm:py-9">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-violet-400/20 bg-violet-500/10 shadow-xl shadow-violet-950/20 sm:h-20 sm:w-20">
            <ShieldCheck
              className="h-9 w-9 text-violet-300"
              strokeWidth={1.7}
            />
          </div>

          <div className="mb-6 flex justify-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />

              <span className="text-xs font-semibold tracking-wide text-emerald-400 sm:text-sm">
                Authentication successful
              </span>
            </div>
          </div>

          <div className="space-y-4 text-center">
            <div className="text-xs font-bold tracking-widest text-violet-300 uppercase">
              Welcome to AuthFlow
            </div>

            <h1 className="text-3xl leading-tight font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
              Welcome back,
              <span className="mt-2 flex flex-wrap items-center justify-center gap-3">
                <span className="bg-linear-to-r from-violet-300 via-purple-300 to-indigo-300 bg-clip-text text-transparent">
                  {username}
                </span>

                <Sparkles className="h-7 w-7 shrink-0 animate-pulse text-violet-400 sm:h-9 sm:w-9" />
              </span>
            </h1>

            <p className="mx-auto max-w-xl text-sm leading-7 text-slate-400 sm:text-base sm:leading-8">
              Your account is ready. Enjoy a secure, reliable, and seamless
              experience every time you sign in.
            </p>
          </div>

          <div className="mx-auto my-6 h-px w-full max-w-xs bg-linear-to-r from-transparent via-white/15 to-transparent" />

          <div className="flex items-center justify-center gap-2.5">
            <LockKeyhole className="h-4 w-4 text-slate-500" />

            <p className="text-xs font-medium tracking-wide text-slate-500 sm:text-sm">
              Your security is our priority.
            </p>
          </div>
        </div>

        <p className="mt-4 text-center text-xs font-medium tracking-widest text-slate-600 uppercase">
          AuthFlow · Secure Authentication
        </p>
      </section>
    </main>
  );
};

export default Hero;
