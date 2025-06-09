"use client";

import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";

function NotFoundContent() {
  return (
    <div className=" min-h-screen flex flex-col items-center justify-center px-6 text-center relative overflow-hidden">
      <h1 className="text-6xl sm:text-8xl font-extrabold bg-clip-text">
        ERROR
      </h1>

      <div className="mt-6">
        <Image
          src="/404.svg"
          alt="404 Illustration"
          width={500}
          height={500}
          className="object-contain"
        />
      </div>

      <p className="mt-6 text-lg sm:text-xl text-slate-700 max-w-md">
        It seems we can&apos;t find the page you&apos;re looking for.
      </p>

      <Link
        href="/"
        className="mt-8 inline-block px-6 py-3 text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg shadow-md hover:from-blue-700 hover:to-purple-700 transform transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
      >
        Back to Home Page
      </Link>

      <footer className="absolute bottom-6 text-sm text-slate-500">
        © {new Date().getFullYear()} – Trust Bessiness Group
      </footer>
    </div>
  );
}

export default function NotFound() {
  return (
    <Suspense fallback={null}>
      <NotFoundContent />
    </Suspense>
  );
}
