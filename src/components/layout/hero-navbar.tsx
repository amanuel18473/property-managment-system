import Link from "next/link";
import LanguageChoice from "../shared/language-choice";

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
            href="/contact-us"
            className="text-white hover:text-primary-yellow transition-colors duration-200 text-base font-medium"
          >
            Contact Us
          </Link>

          {/* Language Selector */}
          <LanguageChoice />
        </div>
      </div>
    </nav>
  );
}
