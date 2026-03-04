import { navigation } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const Footer = () => {
  return (
    <footer
      className="mt-16 bg-gradient-to-br from-[#031f49] via-[#04357a] to-[#0651b0] text-white"
      aria-labelledby="footer-heading"
    >
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>

      <div className="page-wrap py-16">
        <div className="grid gap-12 xl:grid-cols-3">
          <div>
            <Image
              src="/logo v1.png"
              alt="Singitronic logo"
              width={220}
              height={68}
              className="h-auto w-[220px]"
            />
            <p className="mt-6 max-w-sm text-sm leading-6 text-blue-100">
              Singitronic delivers modern electronics with a reliable shopping experience,
              curated recommendations, and fast checkout.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 xl:col-span-2 md:grid-cols-4">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-cyan-100">Sale</h3>
              <ul role="list" className="mt-4 space-y-3">
                {navigation.sale.map((item) => (
                  <li key={item.name}>
                    <Link href={item.href} className="text-sm text-blue-100 transition hover:text-white">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-cyan-100">About</h3>
              <ul role="list" className="mt-4 space-y-3">
                {navigation.about.map((item) => (
                  <li key={item.name}>
                    <Link href={item.href} className="text-sm text-blue-100 transition hover:text-white">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-cyan-100">Buying</h3>
              <ul role="list" className="mt-4 space-y-3">
                {navigation.buy.map((item) => (
                  <li key={item.name}>
                    <Link href={item.href} className="text-sm text-blue-100 transition hover:text-white">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-cyan-100">Support</h3>
              <ul role="list" className="mt-4 space-y-3">
                {navigation.help.map((item) => (
                  <li key={item.name}>
                    <Link href={item.href} className="text-sm text-blue-100 transition hover:text-white">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/15 pt-6 text-xs text-blue-100">
          (c) {new Date().getFullYear()} Singitronic. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
