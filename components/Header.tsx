"use client";

import { usePathname } from "next/navigation";
import React, { useCallback, useEffect } from "react";
import HeaderTop from "./HeaderTop";
import Image from "next/image";
import SearchInput from "./SearchInput";
import Link from "next/link";
import CartElement from "./CartElement";
import NotificationBell from "./NotificationBell";
import HeartElement from "./HeartElement";
import { signOut, useSession } from "next-auth/react";
import toast from "react-hot-toast";
import { useWishlistStore } from "@/app/_zustand/wishlistStore";
import apiClient from "@/lib/api";

const Header = () => {
  const { data: session } = useSession();
  const pathname = usePathname();
  const { wishlist, setWishlist, wishQuantity } = useWishlistStore();

  const isAdminRoute = pathname.startsWith("/admin");

  const handleLogout = () => {
    setTimeout(() => signOut(), 1000);
    toast.success("Logout successful!");
  };

  // Getting all wishlist items by user id.
  const getWishlistByUserId = useCallback(
    async (id: string) => {
      const response = await apiClient.get(`/api/wishlist/${id}`, {
        cache: "no-store",
      });
      const wishlistData = await response.json();
      const productArray: {
        id: string;
        title: string;
        price: number;
        image: string;
        slug: string;
        stockAvailabillity: number;
      }[] = [];

      // Temporary disable wishlist fetching while legacy endpoint is stabilized.
      return;

      wishlistData.map((item: any) =>
        productArray.push({
          id: item?.product?.id,
          title: item?.product?.title,
          price: item?.product?.price,
          image: item?.product?.mainImage,
          slug: item?.product?.slug,
          stockAvailabillity: item?.product?.inStock,
        })
      );

      setWishlist(productArray);
    },
    [setWishlist]
  );

  // Getting user by email so we can fetch wishlist by user id.
  const getUserByEmail = useCallback(() => {
    if (!session?.user?.email) return;

    apiClient
      .get(`/api/users/email/${session.user.email}`, { cache: "no-store" })
      .then((response) => response.json())
      .then((data) => {
        getWishlistByUserId(data?.id);
      });
  }, [getWishlistByUserId, session?.user?.email]);

  useEffect(() => {
    getUserByEmail();
  }, [getUserByEmail, wishlist.length]);

  return (
    <header className="sticky top-0 z-40">
      <HeaderTop />

      <div className="border-b border-[var(--line-soft)] bg-[rgba(255,255,255,0.92)] backdrop-blur-md">
        <div className="page-wrap">
          {!isAdminRoute ? (
            <div className="grid min-h-24 grid-cols-[auto_1fr_auto] items-center gap-6 py-3 max-lg:grid-cols-1 max-lg:py-4">
              <Link href="/" className="justify-self-start">
                <Image
                  src="/logo v1.png"
                  width={164}
                  height={50}
                  alt="Singitronic logo"
                  className="h-auto w-[164px]"
                  priority
                />
              </Link>

              <SearchInput />

              <div className="flex items-center justify-self-end rounded-2xl border border-[var(--line-soft)] bg-white/90 px-4 py-2 shadow-sm max-lg:justify-self-start">
                <NotificationBell className="mr-2" />
                <HeartElement wishQuantity={wishQuantity} />
                <CartElement />
              </div>
            </div>
          ) : (
            <div className="flex min-h-20 items-center justify-between gap-4 py-3">
              <Link href="/">
                <Image
                  src="/logo v1.png"
                  width={140}
                  height={42}
                  alt="Singitronic logo"
                  className="h-auto w-[140px]"
                />
              </Link>
              <div className="flex items-center gap-3">
                <NotificationBell />
                <div className="dropdown dropdown-end">
                  <div
                    tabIndex={0}
                    role="button"
                    className="rounded-full border border-[var(--line-soft)] bg-white p-1 shadow-sm"
                  >
                    <Image
                      src="/randomuser.jpg"
                      alt="Admin profile photo"
                      width={34}
                      height={34}
                      className="rounded-full"
                    />
                  </div>
                  <ul
                    tabIndex={0}
                    className="dropdown-content z-[1] mt-2 w-52 rounded-xl border border-[var(--line-soft)] bg-white p-2 shadow-lg"
                  >
                    <li>
                      <Link href="/admin">Dashboard</Link>
                    </li>
                    <li>
                      <a>Profile</a>
                    </li>
                    <li onClick={handleLogout}>
                      <a href="#">Logout</a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
