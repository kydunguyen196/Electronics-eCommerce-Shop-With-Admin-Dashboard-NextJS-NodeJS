import Link from "next/link";
import React from "react";

const IntroducingSection = () => {
  return (
    <section className="py-20">
      <div className="page-wrap">
        <div className="ocean-card relative overflow-hidden px-8 py-12 md:px-12">
          <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[var(--brand-100)]/80 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-28 w-52 bg-gradient-to-r from-[var(--brand-100)]/70 to-transparent blur-2xl" />

          <div className="relative z-10 max-w-3xl">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-[var(--brand-600)]">
              Introducing Singitronic
            </p>
            <h2 className="mb-4 text-4xl font-extrabold text-[var(--text-main)] md:text-5xl">
              Smart electronics, cleaner layout, faster purchase flow
            </h2>
            <p className="mb-2 text-base text-[var(--text-muted)]">
              Built for tech lovers who want premium design and practical specs.
            </p>
            <p className="mb-7 text-base text-[var(--text-muted)]">
              Compare products quickly, find categories faster, and checkout with less friction.
            </p>
            <Link href="/shop" className="ocean-btn-primary inline-flex px-7 py-3 text-sm font-semibold">
              Shop Now
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IntroducingSection;
