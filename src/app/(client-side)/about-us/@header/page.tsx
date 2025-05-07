import NavLink from "@/components/shared/nav-link";
import { ChevronDown, Flag, UserCircle2 } from "lucide-react";

export default function AboutUsHeader() {
  return (
    <header className="fixed top-0 left-0 z-50 w-full bg-gray-100 py-3 px-5 flex flex-col">
      <div className="flex items-center gap-2 self-end">
        <small>
          <Flag />
        </small>
        <small className="font-bold">En</small>
        <ChevronDown />
      </div>
      <div className="flex justify-between items-center">
        <h1 className="text-primary-yellow text-4xl font-bold mb-4">
          Trust Technologies
        </h1>
        <nav className="flex gap-4">
          <NavLink href="/">Home</NavLink>
          <NavLink href="who-are-we">Who Are We?</NavLink>
          <NavLink href="our-services">Our Services</NavLink>
          <NavLink href="help">Help</NavLink>
          <NavLink href="/about-us">About Us</NavLink>
          <NavLink href="/contact-us">Contact</NavLink>
          <NavLink href="/blog">Blog</NavLink>
          <NavLink href="/login">
            <UserCircle2 />
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
