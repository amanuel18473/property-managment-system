"use client";

import Image from 'next/image';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Navbar() {
  const [bookmarkCount, setBookmarkCount] = useState(0);

  useEffect(() => {
    // Update bookmark count when component mounts and when localStorage changes
    const updateBookmarkCount = () => {
      try {
        const bookmarks = JSON.parse(localStorage?.getItem('bookmarkedProperties') || '[]');
        setBookmarkCount(bookmarks.length);
      } catch (error) {
        console.error('Error loading bookmark count:', error);
        setBookmarkCount(0);
      }
    };

    updateBookmarkCount();

    // Listen for storage changes
    window.addEventListener('storage', updateBookmarkCount);
    return () => window.removeEventListener('storage', updateBookmarkCount);
  }, []);

  return (
    <div className="sticky top-0 bg-white z-50 shadow-md  pr-5">

      <div className="w-full flex items-center justify-between flex-wrap gap-4 py-4">
        {/* Logo and Title - Left */}
        <div className="flex items-center gap-1">
          <Image
            src="/images/trust-property-logo1.png"
            alt="Trust Business Group Logo"
            width={80}
            height={80}
            className="rounded-full bg-white p-0"
          />
          <div>
            <h2 className="text-xl font-bold text-primary-yellow uppercase tracking-wider">
              Trust Business Group
            </h2>
            <Link href="/property" className="text-sm text-blue-500 underline block pl-1">
              <p className="text-sm text-gray-400 leading-relaxed">
                Trust Properties
              </p>
            </Link>
          </div>
        </div>

        {/* Search Field - Center */}
        <div className="flex-1 max-w-md w-full px-4">
          <input
            type="text"
            placeholder="Search..."
            className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent"
          />
        </div>

        {/* Profile and Language - Right */}
        <div className="flex items-center gap-4 pr-2">
          <Link 
            href="/bookmarks" 
            className="relative cursor-pointer hover:opacity-80 transition-opacity"
            aria-label="View bookmarked properties"
          >
            <div className="relative">
              <svg className="w-5 h-5 text-primary-yellow" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
              </svg>
              {bookmarkCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {bookmarkCount}
                </span>
              )}
            </div>
          </Link>
          {/* <div className="relative group cursor-pointer">
            <div className="flex items-center gap-1 text-black group-hover:text-primary-yellow transition-colors duration-200">
              <span className="text-base font-medium">EN</span>
              <ChevronDown size={18} />
            </div>
            <ul className="absolute top-full mt-2 right-0 bg-white text-black shadow-md rounded-md hidden group-hover:block">
              <li className="px-4 py-2 hover:bg-gray-100">EN</li>
              <li className="px-4 py-2 hover:bg-gray-100">አማ</li>
            </ul>
          </div> */}
          <div className="w-9 h-9 rounded-full bg-gray-300 flex items-center justify-center">
            <span className="text-white font-semibold">P</span>
          </div>
        </div>
      </div>
    </div>
  );
} 