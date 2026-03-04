"use client";

import { signOut, useSession } from "next-auth/react";
import Link from "next/link";
import React from "react";
import toast from "react-hot-toast";
import {
  FaHeadphones,
  FaLocationDot,
  FaRegEnvelope,
  FaRegUser,
} from "react-icons/fa6";

const HeaderTop = () => {
  const { data: session }: any = useSession();

  const handleLogout = () => {
    setTimeout(() => signOut(), 1000);
    toast.success("Logout successful!");
  };

  return (
    <div className="bg-gradient-to-r from-[#05357c] via-[#0056c9] to-[#0b72ff] text-white">
      <div className="page-wrap flex min-h-11 items-center justify-between gap-3 py-1 max-lg:flex-col max-lg:py-2">
        <ul className="flex flex-wrap items-center gap-4 text-xs font-medium md:text-sm">
          <li className="ocean-pill flex items-center gap-2 px-3 py-1 text-[11px] font-semibold text-[#0f5ac4] md:text-xs">
            <FaLocationDot />
            <span>Worldwide Shipping</span>
          </li>
          <li className="flex items-center gap-2">
            <FaHeadphones className="text-white/90" />
            <span>+84 344079399</span>
          </li>
          <li className="flex items-center gap-2">
            <FaRegEnvelope className="text-white/90" />
            <span>nguyentukydu@gmail.com</span>
          </li>
        </ul>

        <ul className="flex items-center gap-5 text-xs font-semibold md:text-sm">
          {!session ? (
            <>
              <li>
                <Link href="/login" className="inline-flex items-center gap-2 hover:text-[#d9ecff]">
                  <FaRegUser />
                  <span>Login</span>
                </Link>
              </li>
              <li>
                <Link href="/register" className="inline-flex items-center gap-2 hover:text-[#d9ecff]">
                  <FaRegUser />
                  <span>Register</span>
                </Link>
              </li>
            </>
          ) : (
            <>
              <li className="max-w-[220px] truncate text-white/95">{session.user?.email}</li>
              <li>
                <button
                  onClick={handleLogout}
                  className="inline-flex items-center gap-2 hover:text-[#d9ecff]"
                >
                  <FaRegUser />
                  <span>Log out</span>
                </button>
              </li>
            </>
          )}
        </ul>
      </div>
    </div>
  );
};

export default HeaderTop;
