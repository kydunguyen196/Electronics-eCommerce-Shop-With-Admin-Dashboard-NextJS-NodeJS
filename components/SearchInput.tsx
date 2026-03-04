// *********************
// Role of the component: Search input element located in the header but it can be used anywhere in your application
// Name of the component: SearchInput.tsx
// Developer: Aleksandar Kuzmanovic
// Version: 1.0
// Component call: <SearchInput />
// Input parameters: no input parameters
// Output: form with search input and button
// *********************

"use client";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { sanitize } from "@/lib/sanitize";

const SearchInput = () => {
  const [searchInput, setSearchInput] = useState<string>("");
  const router = useRouter();

  // function for modifying URL for searching products
  const searchProducts = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Sanitize the search input before using it in URL
    const sanitizedSearch = sanitize(searchInput);
    router.push(`/search?search=${encodeURIComponent(sanitizedSearch)}`);
    setSearchInput("");
  };

  return (
    <form
      className="flex w-full items-center overflow-hidden rounded-2xl border border-[var(--line-soft)] bg-white shadow-sm"
      onSubmit={searchProducts}
    >
      <input
        type="text"
        value={searchInput}
        onChange={(e) => setSearchInput(e.target.value)}
        placeholder="Search products, brands, categories..."
        className="h-12 w-full border-0 bg-transparent px-4 text-sm text-[var(--text-main)] outline-none focus:ring-0"
      />
      <button
        type="submit"
        className="ocean-btn-primary mx-1.5 h-9 px-5 text-sm font-semibold"
      >
        Search
      </button>
    </form>
  );
};

export default SearchInput;
