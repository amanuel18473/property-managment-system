import React from "react";
import { Input } from "../ui/input";
import {
  Bookmark,
  ChevronDown,
  Search,
  ShoppingCart,
  User2,
} from "lucide-react";
import Link from "next/link";

export default function MachineryHeader() {
  return (
    <header className="fixed h-20 top-0 left-0 right-0 z-40 bg-white border-b shadow-sm">
      <div className="mx-auto flex items-center justify-between px-6 py-4 gap-4">
        {/* Logo */}
        <h2 className="text-2xl font-bold text-gray-800 tracking-tight w-64">
          <span className="text-primary">Trust</span> Machinery
        </h2>

        {/* Search Bar */}
        <div className="flex-1 max-w-xl relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <Input
            placeholder="Search here for more..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-gray-50 border-gray-200 focus-visible:ring-1 focus-visible:ring-primary transition"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          {[
            { icon: ShoppingCart, label: "Cart", href: "/cart" },
            { icon: Bookmark, label: "Saved", href: "/bookmarks" },
            { icon: User2, label: "Profile", href: "/profile" },
          ].map(({ icon: Icon, label, href }, i) => (
            <Link
              key={i}
              href={href}
              aria-label={label}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <Icon className="h-5 w-5 text-gray-700" />
            </Link>
          ))}

          {/* Language Selector */}
          <div className="relative group">
            <button className="flex items-center gap-1 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors">
              <span className="font-medium text-gray-700 text-sm">EN</span>
              <ChevronDown className="h-4 w-4 text-gray-500 transition-transform group-hover:rotate-180" />
            </button>

            <div className="absolute right-0 top-full mt-2 w-32 bg-white border rounded-lg shadow-lg opacity-0 group-hover:opacity-100 group-hover:translate-y-0 translate-y-1 pointer-events-none group-hover:pointer-events-auto transition-all">
              <ul className="py-2">
                <li className="px-4 py-2.5 hover:bg-gray-50 cursor-pointer text-sm font-medium text-gray-700">
                  EN
                </li>
                <li className="px-4 py-2.5 hover:bg-gray-50 cursor-pointer text-sm font-medium text-gray-700">
                  አማ
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
