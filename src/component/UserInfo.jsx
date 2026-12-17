"use client";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

const UserInfo = () => {
  const { data: session } = authClient.useSession();
  const user = session?.user;
  const [isOpen, setIsOpen] = useState(false);

  const handleSingout = async () => {
    await authClient.signOut();
    setIsOpen(false);
  };

  return (
    <div className="relative">
      {user ? (
        <div>
          {/* Profile Image, Name & Arrow */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center gap-2 rounded-full p-1 transition hover:bg-base-200"
          >
            <div className="avatar">
              <div className="w-10 rounded-full ring-2 ring-primary ring-offset-2 ring-offset-base-100">
                <img src={user?.image || "/default-avatar.png"} alt="Avatar" />
              </div>
            </div>

            <span className="max-w-28 truncate text-sm font-semibold text-base-content">
              {user.name}
            </span>

            <ChevronDown
              size={18}
              className={`transition-transform duration-300 ${
                isOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Dropdown */}
          {isOpen && (
            <div className="absolute right-0 top-14 z-50 w-64 rounded-xl bg-base-100 p-3 shadow-lg">
              {/* User Name & Email */}
              <div className="px-3 py-3">
                <h2 className="text-sm font-bold text-base-content">
                  {user.name}
                </h2>

                <p className="mt-1 truncate text-xs text-base-content/60">
                  {user.email}
                </p>
              </div>

              <div className="my-2 border-t border-base-300"></div>

              {/* My Profile */}
              <Link
                href="/profile"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-base-content transition hover:bg-base-200"
              >
                <span>👤</span>
                আমার প্রোফাইল
              </Link>

              {/* Sign Out */}
              <button
                onClick={handleSingout}
                className="btn btn-xs mt-2 w-full rounded-lg border-0 bg-[#05893E] text-white hover:bg-[#047532]"
              >
                সাইন আউট
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
          <Link
            href="/singin"
            className="whitespace-nowrap rounded-lg border border-[#05893E] px-2.5 py-2 text-[10px] font-semibold text-[#05893E] transition hover:bg-[#e8f5ec] sm:px-5 sm:py-2.5 sm:text-xs"
          >
            সাইন ইন
          </Link>

          <Link
            href="/singup"
            className="whitespace-nowrap rounded-lg bg-[#05893E] px-2.5 py-2 text-[10px] font-semibold text-white shadow-sm transition hover:bg-[#047532] sm:px-5 sm:py-2.5 sm:text-xs"
          >
            সাইন আপ
          </Link>
        </div>
      )}
    </div>
  );
};

export default UserInfo;
