// *********************
// Role of the component: Category Item that will display category icon, category name and link to the category
// Name of the component: CategoryItem.tsx
// Developer: Aleksandar Kuzmanovic
// Version: 1.0
// Component call: <CategoryItem title={title} href={href} ><Image /></CategoryItem>
// Input parameters: CategoryItemProps interface
// Output: Category icon, category name and link to the category
// *********************

import Link from "next/link";
import React, { type ReactNode } from "react";

interface CategoryItemProps {
  children: ReactNode;
  title: string;
  href: string;
}

const CategoryItem = ({ title, children, href }: CategoryItemProps) => {
  return (
    <Link href={href} className="block">
      <div className="ocean-card flex h-full min-h-[150px] flex-col items-center justify-center gap-y-3 px-4 py-6 text-center text-[var(--text-main)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_16px_32px_rgba(24,84,152,0.18)]">
        {children}

        <h3 className="text-base font-semibold md:text-lg">{title}</h3>
      </div>
    </Link>
  );
};

export default CategoryItem;
