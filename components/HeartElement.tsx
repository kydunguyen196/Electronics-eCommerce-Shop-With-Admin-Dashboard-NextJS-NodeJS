// *********************
// Role of the component: Wishlist icon with quantity located in the header
// Name of the component: HeartElement.tsx
// Developer: Aleksandar Kuzmanovic
// Version: 1.0
// Component call: <HeartElement />
// Input parameters: no input parameters
// Output: wishlist icon with quantity
// *********************

"use client";
import Link from "next/link";
import React from "react";
import { FaHeart } from "react-icons/fa6";

const HeartElement = ({wishQuantity}: {wishQuantity: number}) => {
  return (
    <div className="relative">
      <Link
        href="/wishlist"
        className="relative mr-2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line-soft)] bg-white text-[var(--text-main)] transition hover:bg-[var(--brand-50)]"
      >
        <FaHeart className="text-lg" />
        <span className="absolute -right-2 -top-2 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[var(--brand-500)] px-1 text-[10px] font-bold text-white">
          { wishQuantity }
        </span>
      </Link>
    </div>
  );
};

export default HeartElement;
