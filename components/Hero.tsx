import Image from "next/image";
import Link from "next/link";
import React from "react";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#032456] via-[#045fc7] to-[#1188ff]">
      <div className="absolute -left-16 -top-16 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
      <div className="absolute right-0 top-10 h-72 w-72 rounded-full bg-cyan-200/25 blur-3xl" />
      <div className="absolute bottom-0 left-1/2 h-48 w-96 -translate-x-1/2 rounded-full bg-white/10 blur-3xl" />

      <div className="page-wrap relative grid min-h-[680px] grid-cols-[1.15fr_0.85fr] items-center gap-14 py-16 max-xl:grid-cols-1 max-xl:gap-10 max-xl:py-14">
        <div className="max-w-2xl">
          <span className="ocean-pill mb-5 inline-flex items-center px-4 py-1.5 text-xs font-bold uppercase tracking-[0.22em]">
            New generation devices
          </span>
          <h1 className="mb-6 text-5xl font-extrabold leading-[1.06] text-white max-md:text-4xl">
            Ocean Blue Tech Experience for Everyday Performance
          </h1>
          <p className="mb-8 max-w-xl text-base leading-7 text-blue-100 max-md:text-sm">
            Discover refined electronics designed for creators, gamers, and smart-home
            enthusiasts. Faster delivery, trusted brands, and cleaner shopping flow in one
            place.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/shop" className="ocean-btn-primary px-7 py-3 text-sm font-semibold">
              Shop Collection
            </Link>
            <Link
              href="/shop/watches"
              className="ocean-btn-secondary px-7 py-3 text-sm font-semibold text-white border-white/40 bg-white/10 hover:bg-white/20 hover:text-white"
            >
              Explore Smart Watches
            </Link>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md floating-drift">
          <div className="ocean-card overflow-hidden rounded-[2rem] border-white/30 bg-white/10 p-6 backdrop-blur-sm">
            <Image
              src="/watch for banner.png"
              width={460}
              height={460}
              alt="Smart watch banner"
              className="h-auto w-full object-contain drop-shadow-[0_22px_35px_rgba(0,0,0,0.28)]"
              priority
            />
          </div>
          <div className="absolute -bottom-4 -left-6 rounded-2xl bg-white/90 px-4 py-3 shadow-xl backdrop-blur">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--brand-600)]">
              Curated Picks
            </p>
            <p className="text-sm font-bold text-[var(--text-main)]">Top-rated wearable gear</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
