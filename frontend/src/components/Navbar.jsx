import { ShieldCheck, UserRound, LogOut, ChevronDown } from "lucide-react";

import { Link, useNavigate } from "react-router-dom";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";

import useUser from "@/context/useUser";
import axios from "axios";
import { toast } from "sonner";

const Navbar = () => {
  const { user, setUser } = useUser();
  const navigate = useNavigate();

  const username = user?.username || "User";
  const email = user?.email || "";

  // Logout Handler
  const logoutHandler = async () => {
    try {
      const accessToken = localStorage.getItem("accessToken");

      const res = await axios.post(
        "https://authflow-bgfc.onrender.com/user/logout",
        {},
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        },
      );

      if (res.data.success) {
        setUser(null);
        localStorage.removeItem("accessToken");

        toast.success("Logged out successfully");

        navigate("/login", { replace: true });
      }
    } catch (error) {
      console.error("Logout Error:", error.response?.data || error.message);

      toast.error(
        error.response?.data?.message || "Unable to logout. Please try again.",
      );
    }
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/90 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5">
        <Link to="/" className="flex items-center gap-2">
          <div className="rounded-xl bg-violet-500/10 p-2">
            <ShieldCheck className="h-6 w-6 text-violet-400" />
          </div>

          <span className="text-xl font-bold tracking-tight text-white">
            Auth<span className="text-violet-400">Flow</span>
          </span>
        </Link>

        {user && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                className="flex items-center gap-2 rounded-full border border-white/10 bg-slate-900 py-1 pl-1 pr-3 transition-colors hover:border-violet-500/50 hover:bg-slate-800"
              >
                <Avatar className="h-9 w-9 border border-violet-400/40">
                  <AvatarFallback className="bg-violet-600 font-semibold text-white">
                    {username.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>

                <span className="hidden text-sm font-medium text-slate-200 sm:block">
                  {username}
                </span>

                <ChevronDown className="h-4 w-4 text-slate-400" />
              </button>
            </DropdownMenuTrigger>

            <DropdownMenuContent
              align="end"
              sideOffset={10}
              className="w-64 border border-white/10 bg-slate-900 p-2 text-white shadow-2xl"
            >
              <DropdownMenuGroup>
                <DropdownMenuLabel className="px-2 py-3">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-violet-600 text-white">
                        {username.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>

                    <div className="min-w-0">
                      <p className="truncate font-semibold text-white">
                        {username}
                      </p>

                      <p className="truncate text-xs font-normal text-slate-400">
                        {email}
                      </p>
                    </div>
                  </div>
                </DropdownMenuLabel>
              </DropdownMenuGroup>

              <DropdownMenuSeparator className="bg-white/10" />

              <DropdownMenuGroup>
                <DropdownMenuItem className="cursor-default gap-3 py-2.5 text-slate-300 focus:bg-slate-800 focus:text-white">
                  <UserRound className="h-4 w-4 text-violet-400" />
                  Signed in account
                </DropdownMenuItem>
              </DropdownMenuGroup>

              <DropdownMenuSeparator className="bg-white/10" />

              <DropdownMenuItem
                onClick={logoutHandler}
                className="cursor-pointer gap-3 py-2.5 text-red-400 focus:bg-red-500/10 focus:text-red-400"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
