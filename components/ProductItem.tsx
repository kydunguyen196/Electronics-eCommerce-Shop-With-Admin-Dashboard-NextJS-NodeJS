// *********************
// Role of the component: Product item component 
// Name of the component: ProductItem.tsx
// Developer: Aleksandar Kuzmanovic
// Version: 1.0
// Component call: <ProductItem product={product} color={color} />
// Input parameters: { product: Product; color: string; }
// Output: Product item component that contains product image, title, link to the single product page, price, button...
// *********************

import Image from "next/image";
import React from "react";
import Link from "next/link";

import { sanitize } from "@/lib/sanitize";

const ProductItem = ({
  product,
  color,
}: {
  product: Product;
  color: string;
}) => {
  const isDarkText = color === "black";

  return (
    <article className={`ocean-card flex h-full flex-col overflow-hidden p-4 ${isDarkText ? "text-[var(--text-main)]" : "text-white"}`}>
      <Link
        href={`/product/${product.slug}`}
        className="group relative flex min-h-[230px] items-center justify-center rounded-xl bg-[var(--surface-2)] p-4"
      >
        <Image
          src={
            product.mainImage
              ? `/${product.mainImage}`
              : "/product_placeholder.jpg"
          }
          width={280}
          height={280}
          sizes="(max-width: 768px) 70vw, 280px"
          className="h-[220px] w-auto object-contain transition duration-300 group-hover:scale-105"
          alt={sanitize(product?.title) || "Product image"}
        />
      </Link>
      <div className="mt-4 flex flex-1 flex-col">
        <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
          {sanitize(product?.manufacturer || "electronics")}
        </p>
        <Link
          href={`/product/${product.slug}`}
          className={`min-h-[56px] text-lg font-semibold ${isDarkText ? "text-[var(--text-main)]" : "text-white"}`}
        >
          {sanitize(product.title)}
        </Link>
        <p className={`mt-2 text-xl font-bold ${isDarkText ? "text-[var(--brand-600)]" : "text-white"}`}>
          ${product.price}
        </p>
        <Link
          href={`/product/${product?.slug}`}
          className="ocean-btn-primary mt-4 inline-flex items-center justify-center px-4 py-2 text-sm font-semibold uppercase tracking-wide"
        >
          View Product
        </Link>
      </div>
    </article>
  );
};

export default ProductItem;
