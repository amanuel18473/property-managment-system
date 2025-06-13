"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

export default function NavLink({
  href,
  children,
  activeSection,
  onClick,
}: {
  href: string;
  children: React.ReactNode;
  activeSection?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}) {
  const pathname = usePathname();

  const isHashLink = href.startsWith("#");
  const targetId = href.replace("#", "");
  const isActive = isHashLink ? activeSection === targetId : pathname === href;

  return (
    <Link
      href={href}
      onClick={onClick}
      className={clsx(
        "px-2 py-2 rounded-xl transition-colors duration-200",
        "text-sm font-medium",
        isActive
          ? "text-primary-yellow"
          : "text-gray-600 hover:text-primary-yellow hover:bg-gray-100"
      )}
      aria-current={isActive ? "page" : undefined}
    >
      {children}
    </Link>
  );
}
