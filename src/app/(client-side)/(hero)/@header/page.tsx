"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useAuthStore } from "@/stores/authStore";
import {
  LogIn,
  LogOut,
  User,
  UserCircle2,
  Loader2,
  Menu,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link as ScrollLink } from "react-scroll";

// 🧩 Services
import { getAllProperties } from "@/services/property-service";
import { getAllMachinery } from "@/services/machinery-service";

/* -----------------------------
   🧱 Data Types
----------------------------- */
type SubItem = {
  title: string;
  desc: string;
  id?: string;
  img?: string;
};

type MegaNavItem = {
  title: string;
  href: string;
  img?: string;
  subItems?: SubItem[];
};

type NavLinkType =
  | {
      name: string;
      mega: true;
      items: MegaNavItem[];
    }
  | {
      name: string;
      href: string;
      mega?: false;
    };

/* -----------------------------
   🌟 Navbar Component
----------------------------- */
export default function HeroNavbar({
  forceVisibleBackground = false,
}: {
  forceVisibleBackground?: boolean;
}) {
  const [propertyItems, setPropertyItems] = useState<MegaNavItem[]>([]);
  const [machineryItems, setMachineryItems] = useState<MegaNavItem[]>([]);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const router = useRouter();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const isFetchingUserData = useAuthStore((s) => s.isFetchingUserData);
  const handleLogout = useAuthStore((s) => s.logout);

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [propertyRes, machineryRes] = await Promise.all([
          getAllProperties({ limit: 10, page: 1 }),
          getAllMachinery({ limit: 10, page: 1 }),
        ]);

        const propertyMapped: MegaNavItem[] =
          propertyRes.data?.map((category: any) => ({
            title: category.name,
            href: `/property`,
            img: category.properties?.[0]?.imageUrls?.[0]?.url || "",
            subItems:
              category.properties?.map((prop: any) => ({
                title: prop.name,
                desc:
                  prop.description?.slice(0, 70) ||
                  "Explore this property for more details.",
                img: prop.imageUrls?.[0]?.url || "",
                id: prop._id,
              })) || [],
          })) || [];

        const machineryMapped: MegaNavItem[] =
          machineryRes.data?.map((category: any) => ({
            title: category.name,
            href: `/machinery`,
            img: category.machineries?.[0]?.imageUrls?.[0]?.url || "",
            subItems:
              category.machineries?.map((m: any) => ({
                title: m.name,
                desc:
                  m.description?.slice(0, 70) ||
                  "Explore this machinery for more details.",
                img: m.imageUrls?.[0]?.url || "",
                id: m._id,
              })) || [],
          })) || [];

        setPropertyItems(propertyMapped);
        setMachineryItems(machineryMapped);
      } catch (error) {
        console.error("Error loading menu data:", error);
      }
    };

    fetchData();
  }, []);

  if (!mounted) return null;

  const navLinks: NavLinkType[] = [
    { name: "About", href: "/pages/about" },
    { name: "Property", mega: true, items: propertyItems },
    { name: "Machinery", mega: true, items: machineryItems },
    { name: "Services", href: "services" },
    { name: "Contact", href: "contact" },
  ];

  return (
    <nav
      className={cn(
        "fixed top-0 z-[999] w-full transition-all duration-500 ease-in-out",
        scrolled || forceVisibleBackground
          ? "bg-[linear-gradient(90deg,rgba(109,137,156,0.85)_0%,rgba(155,173,186,0.85)_50%,rgba(189,189,189,0.85)_100%)] backdrop-blur-md"
          : "bg-transparent"
      )}
    >
      <div className="relative mx-auto max-w-[1280px] flex items-center justify-between h-[56px] px-6 md:px-12">
        {/* LEFT LINKS (Desktop) */}
        <div className="hidden lg:flex flex-1 justify-start items-center gap-8">
          {navLinks.slice(0, 3).map((link) =>
            isMegaLink(link) ? (
              <MegaMenu key={link.name} link={link} />
            ) : (
              <Link
                key={link.name}
                href={link.href}
                className="uppercase cursor-pointer !text-[12px] font-medium tracking-[1px] text-white hover:text-[#d5a249] transition-colors duration-300"
              >
                {link.name}
              </Link>
            )
          )}
        </div>

        {/* CENTER LOGO */}
        <div className="absolute left-1/2 -translate-x-1/2 flex items-center h-full">
          <Link href="/" className="flex items-center justify-center">
            <Image
              src="/trust-bussiness-group-logo.svg"
              alt="Logo"
              width={130}
              height={32}
              className="object-contain brightness-0 invert"
            />
          </Link>
        </div>

        {/* RIGHT LINKS (Desktop) */}
        <div className="hidden lg:flex flex-1 justify-end items-center gap-8">
          {navLinks.slice(3).map((link) => {
            if (!("mega" in link)) {
              return (
                <ScrollLink
                  key={link.name}
                  to={link.href}
                  smooth
                  duration={700}
                  offset={-70}
                  spy
                  className="uppercase cursor-pointer !text-[12px] font-medium tracking-[1px] text-white hover:text-[#d5a249] transition-colors duration-300"
                >
                  {link.name}
                </ScrollLink>
              );
            }
            return null;
          })}

          {isFetchingUserData ? (
            <Loader2 />
          ) : isAuthenticated ? (
            <DropdownProfile
              onLogout={() => handleLogout(() => router.replace("/login"))}
            />
          ) : (
            <Button
              asChild
              variant="ghost"
              size="sm"
              className="text-white !text-[11px] hover:text-[#d5a249] hover:bg-white/10 border border-white/30 px-4 py-1.5 rounded-lg font-medium tracking-wide transition-all duration-300"
            >
              <Link href="/login" className="flex items-center gap-1.5">
                <LogIn size={11} />
                <span>Login</span>
              </Link>
            </Button>
          )}
        </div>

        {/* MOBILE MENU TOGGLE */}
        <div className="lg:hidden flex items-center gap-4 ml-auto">
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="text-white hover:text-[#d5a249] transition-colors"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* MOBILE BACKDROP */}
      <div
        onClick={() => setMobileOpen(false)}
        className={cn(
          "fixed inset-0 bg-black/40 backdrop-blur-sm z-[998] transition-opacity duration-300",
          mobileOpen ? "opacity-100 visible" : "opacity-0 invisible"
        )}
      />

      {/* MOBILE MENU PANEL */}
      <div
        className={cn(
          "fixed top-0 right-0 w-3/4 max-w-[320px] h-full bg-white text-black shadow-2xl transform transition-transform duration-300 ease-in-out z-[1000] overflow-y-auto",
          mobileOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="p-6 space-y-6">
          <div className="flex justify-between items-center">
            <Image
              src="/trust-bussiness-group-logo.svg"
              alt="Logo"
              width={120}
              height={30}
              className="object-contain"
            />
            <button onClick={() => setMobileOpen(false)}>
              <X size={22} className="text-gray-600" />
            </button>
          </div>

          <div className="space-y-4">
            {navLinks.map((link) =>
              isMegaLink(link) ? (
                <MobileAccordion key={link.name} link={link} />
              ) : (
                <ScrollLink
                  key={link.name}
                  to={link.href}
                  smooth
                  duration={700}
                  offset={-70}
                  spy
                  onClick={() => setMobileOpen(false)}
                  className="block uppercase text-sm font-medium text-gray-800 hover:text-[#d5a249] transition-colors"
                >
                  {link.name}
                </ScrollLink>
              )
            )}
          </div>

          <div className="pt-4 border-t border-gray-200">
            {isAuthenticated ? (
              <button
                onClick={() => {
                  handleLogout(() => router.replace("/login"));
                  setMobileOpen(false);
                }}
                className="flex items-center gap-2 text-red-600 hover:text-red-500 text-sm"
              >
                <LogOut size={16} /> Logout
              </button>
            ) : (
              <Link
                href="/login"
                className="flex items-center gap-2 text-sm text-gray-800 hover:text-[#d5a249]"
                onClick={() => setMobileOpen(false)}
              >
                <LogIn size={16} /> Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

/* -----------------------------
   🔧 Helpers + Sub Components
----------------------------- */
function isMegaLink(
  link: NavLinkType
): link is Extract<NavLinkType, { mega: true }> {
  return "mega" in link && link.mega === true;
}

/* -----------------------------
   🖥️ Mega Menu (Desktop)
----------------------------- */
function MegaMenu({ link }: { link: Extract<NavLinkType, { mega: true }> }) {
  const router = useRouter();
  const [activeItem, setActiveItem] = useState<MegaNavItem | null>(null);
  const [activeSub, setActiveSub] = useState<SubItem | null>(null);
  const [open, setOpen] = useState(false);
  let timeout: NodeJS.Timeout;

  const handleEnter = () => {
    clearTimeout(timeout);
    setOpen(true);
  };

  const handleLeave = () => {
    timeout = setTimeout(() => {
      setOpen(false);
      setActiveItem(null);
      setActiveSub(null);
    }, 150);
  };

  const hasSubItems = activeItem?.subItems && activeItem.subItems.length > 0;

  const handleSubClick = (item: SubItem) => {
    if (item.id) {
      const base =
        link.name.toLowerCase() === "property" ? "/property" : "/machinery";
      router.push(`${base}/${item.id}`);
      setOpen(false);
    }
  };

  const handleViewAllClick = () => {
    const base =
      link.name.toLowerCase() === "property"
        ? "/property"
        : "/machinery";
    router.push(base);
    setOpen(false);
    setActiveItem(null);
    setActiveSub(null);
  };

  return (
    <div
      className="relative group"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <button className="mega-button uppercase !text-[12px] font-medium tracking-[1px] text-white hover:text-[#d5a249] transition-colors duration-300 select-none">
        {link.name}
      </button>

      {open && link.items.length > 0 && (
        <div
          className="absolute
left-0 top-full mt-0 w-[980px] bg-white/95 backdrop-blur-xl shadow-2xl rounded-md flex overflow-hidden"
          style={{ height: "540px" }}
        >
          {/* LEFT COLUMN */}
          <div className="w-[35%] flex flex-col p-10 gap-4 border-r border-gray-200 bg-gray-50/60">
            {/* ➕ “View All” link at the top */}
            <div
              onClick={handleViewAllClick}
              className="cursor-pointer transition-all p-2 rounded-md text-[13px] font-semibold uppercase text-gray-800 hover:text-[#d5a249]"
            >
              {link.name === "Property" ? "View All Property" : "View All Machinery"}
            </div>

            {link.items.map((item) => (
              <div
                key={item.title}
                onMouseEnter={() => {
                  setActiveItem(item);
                  setActiveSub(null);
                }}
                onClick={() => router.push(item.href)}
                className={cn(
                  "cursor-pointer transition-all p-2 rounded-md text-[13px] font-semibold uppercase",
                  activeItem?.title === item.title
                    ? "text-[#d5a249]"
                    : "text-gray-800 hover:text-[#d5a249]"
                )}
              >
                {item.title}
              </div>
            ))}
          </div>

          {/* MIDDLE COLUMN */}
          {hasSubItems && (
            <div className="w-[30%] flex flex-col justify-start p-10 gap-5 border-r border-gray-200 bg-white transition-all duration-300">
              {activeItem?.subItems?.map((sub) => (
                <div
                  key={`${activeItem.title}-${sub.title}`}
                  onMouseEnter={() => setActiveSub(sub)}
                  onClick={() => handleSubClick(sub)}
                  className={cn(
                    "cursor-pointer transition-all",
                    activeSub?.title === sub.title
                      ? "text-[#d5a249]"
                      : "text-gray-800 hover:text-[#d5a249]"
                  )}
                >
                  <h5 className="text-[13px] font-medium">{sub.title}</h5>
                  <p className="text-[11px] text-gray-500">{sub.desc}</p>
                </div>
              ))}
            </div>
          )}

          {/* RIGHT COLUMN */}
          <div
            className={cn(
              hasSubItems ? "w-[35%]" : "flex-1",
              "relative h-full overflow-hidden rounded-r-md"
            )}
          >
            <Image
              key={activeSub?.title || activeItem?.title || link.items[0]?.title}
              src={activeSub?.img || activeItem?.img || link.items[0]?.img || ""}
              alt={activeSub?.title || activeItem?.title || link.items[0]?.title}
              fill
              className="object-cover transition-transform duration-700 ease-in-out scale-105 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-6 text-white transition-opacity duration-500">
              <h3 className="text-lg font-semibold mb-1">
                {activeSub?.title || activeItem?.title || link.items[0]?.title}
              </h3>
              <p className="text-sm text-gray-200">
                {activeSub?.desc || activeItem?.title}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* -----------------------------
   📱 Mobile Accordion
----------------------------- */
function MobileAccordion({ link }: { link: Extract<NavLinkType, { mega: true }> }) {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  return (
    <div className="border-b border-gray-200 pb-2 bg-white">
      <button
        onClick={() => setOpen(!open)}
        className="flex justify-between items-center w-full uppercase text-sm font-semibold text-gray-900"
      >
        {link.name}
        <span>{open ? "–" : "+"}</span>
      </button>

      {open && (
        <div className="mt-2 pl-2 space-y-2 h-full">
          {/* ➕ “View All” first */}
          <div
            onClick={() =>
              router.push(link.name.toLowerCase() === "property" ? "/property" : "/machinery")
            }
            className="text-[13px] text-gray-800 font-medium hover:text-[#d5a249] cursor-pointer"
          >
            {link.name === "Property" ? "View All Property" : "View All Machinery"}
          </div>

          {link.items.map((cat) => (
            <div key={cat.title}>
              <button
                onClick={() => router.push(cat.href)}
                className="text-[13px] text-gray-800 font-medium hover:text-[#d5a249] transition-colors"
              >
                {cat.title}
              </button>
              {cat.subItems && cat.subItems.length > 0 && (
                <ul className="pl-3 mt-1 space-y-1">
                  {cat.subItems.slice(0, 4).map((sub) => (
                    <li key={sub.id}>
                      <button
                        onClick={() => router.push(`${cat.href}/${sub.id}`)}
                        className="text-[12px] text-gray-600 hover:text-[#d5a249] transition-colors"
                      >
                        {sub.title}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* -----------------------------
   👤 Dropdown Profile
----------------------------- */
function DropdownProfile({ onLogout }: { onLogout: () => void }) {
  return (
    <div className="relative group">
      <Button
        variant="ghost"
        size="sm"
        className="text-white hover:text-[#d5a249] hover:bg-white/10 transition-all duration-300 px-3 py-1.5 rounded-lg border border-transparent hover:border-white/20 hover:scale-105"
      >
        <UserCircle2 size={16} />
      </Button>

      <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-md shadow-2xl p-2 hidden group-hover:block">
        <Link
          href="/profile"
          className="flex items-center gap-2 px-3 py-2 text-sm text-black hover:text-[#d5a249]"
        >
          <User size={14} /> Profile
        </Link>
        <button
          onClick={onLogout}
          className="flex items-center gap-2 px-3 py-2 text-sm text-red-500 hover:text-red-400 w-full text-left"
        >
          <LogOut size={14} /> Logout
        </button>
      </div>
    </div>
  );
}
