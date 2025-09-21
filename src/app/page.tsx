"use client";

import Link from "next/link";
export default function HomePage() {
  return (
    <div className="h-full p-4">
      <h1 className="text-2xl font-bold mb-4">home page</h1>
      <p>
        立即前往
        {/* <Link className=" text-red-600 underline" href="/profile"> */}
        <Link className=" text-blue-500 underline" href="/list">
          清單頁面
        </Link>
      </p>
    </div>
  );
}
