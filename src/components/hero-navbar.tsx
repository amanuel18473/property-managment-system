import { ChevronDown } from "lucide-react";
import Link from "next/link";

export default function HeroNavbar() {
  return (
    <nav className="w-full bg-transparent py-4 px-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="text-primary-yellow text-2xl font-extrabold tracking-wide"
        >
          Trust Properties
        </Link>

        {/* Right Side Links */}
        <div className="flex items-center gap-6">
          <Link
            href="/about-us"
            className="text-white hover:text-primary-yellow transition-colors duration-200 text-base font-medium"
          >
            About Us
          </Link>
          <Link
            href="/contact"
            className="text-white hover:text-primary-yellow transition-colors duration-200 text-base font-medium"
          >
            Contact Us
          </Link>

          {/* Language Selector */}
          <div className="relative group cursor-pointer">
            <div className="flex items-center gap-1 text-white group-hover:text-primary-yellow transition-colors duration-200">
              <span className="text-base font-medium">EN</span>
              <ChevronDown size={18} />
            </div>
            <ul className="absolute top-full mt-2 right-0 bg-white text-black shadow-md rounded-md hidden group-hover:block">
              <li className="px-4 py-2 hover:bg-gray-100">EN</li>
              <li className="px-4 py-2 hover:bg-gray-100">አማ</li>
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
}
