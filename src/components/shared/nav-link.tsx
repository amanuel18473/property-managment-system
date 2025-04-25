// components/NavLink.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

export default function NavLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const isActive = pathname === href;

  return (
    <Link
      href={href}
      className={clsx(
        "px-2 py-2 rounded-xl transition-colors duration-200",
        "text-sm font-medium",
        isActive
          ? " text-primary-yellow"
          : "text-gray-600 hover:text-primary-yellow hover:bg-gray-100"
      )}
      aria-current={isActive ? "page" : undefined}
    >
      {children}
    </Link>
  );
}
