"use client";

import Image from 'next/image';
import Link from 'next/link';

export default function Navbar() {
  return (
    <div className="sticky top-0 bg-white z-20 pr-5 shadow-sm">
      <div className="w-full flex flex-col md:flex-row items-center justify-between gap-1 px-3 py-1">
        {/* Logo and Title - Left */}
        <div className="flex items-center gap-1 w-full md:w-auto justify-between md:justify-start">
          <Link href="/" className="hover:opacity-80 transition-opacity">
            <Image
              src="/images/trust-property-logo1.png"
              alt="Trust Business Group Logo"
              width={100}
              height={100}
              className="rounded-full bg-white p-0 w-12 h-12 md:w-14 md:h-14 lg:w-16 lg:h-16"
            />
          </Link>
          <div className="hidden md:block">
            <Link href="/property" className="text-sm text-blue-500 underline block pl-1">
              <p className="text-xs text-gray-400 leading-relaxed">
                Trust Properties
              </p>
            </Link>
          </div>
          <div className="flex items-center gap-2 md:hidden">
            <Link 
              href="/bookmarks" 
              className="relative cursor-pointer hover:opacity-80 transition-opacity"
              aria-label="View bookmarked properties"
            >
              <div className="relative">
                <div className="w-7 h-7 rounded-full bg-primary-yellow flex items-center justify-center hover:bg-primary-yellow/80 transition-colors">
                  <svg 
                    className="w-4 h-4 text-white" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                  </svg>
                </div>
              </div>
            </Link>
            <Link 
              href="/profile" 
              className="cursor-pointer hover:opacity-80 transition-opacity"
              aria-label="View profile"
            >
              <div className="w-7 h-7 rounded-full bg-gray-300 flex items-center justify-center">
                <span className="text-white font-semibold text-xs">P</span>
              </div>
            </Link>
          </div>
        </div>

        {/* Search Field - Center */}
        <div className="w-full md:flex-1 md:max-w-md px-2 md:px-4">
          <input
            type="text"
            placeholder="Search..."
            className="w-full px-3 py-1.5 md:px-4 md:py-1.5 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent text-sm"
          />
        </div>

        {/* Profile and Language - Right */}
        <div className="hidden md:flex items-center gap-2 md:gap-4 pr-2">
          <Link 
            href="/bookmarks" 
            className="relative cursor-pointer hover:opacity-80 transition-opacity"
            aria-label="View bookmarked properties"
          >
            <div className="relative">
              <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-primary-yellow flex items-center justify-center hover:bg-primary-yellow/80 transition-colors">
                <svg 
                  className="w-4 h-4 md:w-5 md:h-5 text-white" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                </svg>
              </div>
            </div>
          </Link>
          <Link 
            href="/profile" 
            className="cursor-pointer hover:opacity-80 transition-opacity"
            aria-label="View profile"
          >
            <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-gray-300 flex items-center justify-center">
              <span className="text-white font-semibold text-xs md:text-sm">P</span>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
} 