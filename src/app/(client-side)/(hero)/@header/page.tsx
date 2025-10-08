"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useAuthStore } from "@/stores/authStore";
import {
  Menu,
  LogIn,
  LogOut,
  User,
  UserCircle2,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { DialogHeader } from "@/components/ui/dialog";
import { DialogTitle } from "@radix-ui/react-dialog";
import { Link as ScrollLink } from "react-scroll";

/* -----------------------------
   🧱 Data Types
----------------------------- */
type SubItem = {
  title: string;
  desc: string;
  img?: string;
};

type MegaNavItem = {
  title: string;
  href: string;
  img: string;
  location?: string;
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
   📋 Nav Links
----------------------------- */
const navLinks: NavLinkType[] = [
  { name: "About", href: "/pages/about" },
  {
    name: "Property",
    mega: true,
    items: [
      {
        title: "Luxury Apartments",
        href: "/properties/apartments",
        img: "/images/property/img1.png",
        location: "Bole, Addis Ababa",
        subItems: [
          {
            title: "Skyview Tower",
            desc: "Elegant apartments with skyline views.",
            img: "/images/property/img1.png",
          },
          {
            title: "Pearl Residence",
            desc: "Modern living with rooftop lounges.",
            img: "/images/property/img2.png",
          },
        ],
      },
      {
        title: "Shopping Mall",
        href: "/properties/mall",
        img: "/images/property/img2.png",
        location: "Megenagna",
        subItems: [
          {
            title: "Retail Zone A",
            desc: "Top-tier lifestyle brands.",
            img: "/images/property/img1.png",
          },
          {
            title: "Entertainment Zone",
            desc: "Dining, cinema & leisure experiences.",
            img: "/images/property/img2.png",
          },
        ],
      },
      {
        title: "Business Tower",
        href: "/properties/business",
        img: "/images/property/img3.png",
        location: "Kazanchis, Addis Ababa",
        subItems: [
          {
            title: "Office Suites",
            desc: "Spacious modern workspaces.",
            img: "/images/property/img1.png",
          },
          {
            title: "Conference Floors",
            desc: "Tech-equipped meeting rooms.",
            img: "/images/property/img2.png",
          },
        ],
      },
    ],
  },
  {
    name: "Machinery",
    mega: true,
    items: [
      {
        title: "Heavy Equipment",
        href: "/machinery/heavy",
        img: "/images/machinery/machinery-1.png",
        location: "Warehouse Zone A",
        subItems: [
          {
            title: "Cranes",
            desc: "High-performance cranes for heavy lifting.",
            img: "/images/machinery/machinery-1.png",
          },
          {
            title: "Loaders",
            desc: "Efficient machinery for construction sites.",
            img: "/images/machinery/machinery-2.png",
          },
        ],
      },
      {
        title: "Light Tools",
        href: "/machinery/tools",
        img: "/images/machinery/machinery-2.png",
        location: "Warehouse Zone B",
        subItems: [
          {
            title: "Generators",
            desc: "Reliable generators for field operations.",
            img: "/images/machinery/machinery-1.png",
          },
          {
            title: "Compressors",
            desc: "High-capacity air compressors.",
            img: "/images/machinery/machinery-2.png",
          },
        ],
      },
    ],
  },
  { name: "Services", href: "services" },
  { name: "Contact", href: "contact" },
];

/* -----------------------------
   🌟 Navbar Component
----------------------------- */
export default function HeroNavbar({
  forceVisibleBackground = false,
}: {
  forceVisibleBackground?: boolean;
}) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);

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

  if (!mounted) return null;

  return (
    <nav
      className={cn(
        "fixed top-0 z-[999] w-full transition-all duration-500 ease-in-out",
        scrolled || forceVisibleBackground
          ? "bg-[linear-gradient(90deg,rgba(109,137,156,0.85)_0%,rgba(155,173,186,0.85)_50%,rgba(189,189,189,0.85)_100%)] backdrop-blur-md"
          : "bg-transparent"
      )}
    >
      <div className="relative mx-auto max-w-[1280px] flex items-center justify-between h-[56px] px-12">
        {/* LEFT LINKS */}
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

        {/* RIGHT LINKS + AUTH */}
        <div className="hidden lg:flex flex-1 justify-end items-center gap-8">
          {navLinks.slice(3).map(
            (link) =>
              "href" in link && (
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
              )
          )}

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
                <span className="text-white !text-[11px]">Login</span>
              </Link>
            </Button>
          )}
        </div>
      </div>
    </nav>
  );
}

/* -----------------------------
   🔧 Helpers + Sub Components
----------------------------- */
function isMegaLink(link: NavLinkType): link is Extract<NavLinkType, { mega: true }> {
  return "mega" in link && link.mega === true;
}

/* -----------------------------
   🧩 MegaMenu Component
----------------------------- */
function MegaMenu({ link }: { link: Extract<NavLinkType, { mega: true }> }) {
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

  return (
    <div
      className="relative group"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <button className="mega-button uppercase !text-[12px] font-medium tracking-[1px] text-white hover:text-[#d5a249] transition-colors duration-300 select-none">
        {link.name}
      </button>

      {open && (
        <div
          className="absolute left-0 top-full mt-0 w-[980px] bg-white/95 backdrop-blur-xl shadow-2xl rounded-md flex overflow-hidden"
          style={{ height: "540px" }}
        >
          {/* LEFT COLUMN: Main Categories */}
          <div className="w-[35%] flex flex-col p-10 gap-4 border-r border-gray-200 bg-gray-50/60">
            {link.items.map((item) => (
              <div
                key={item.title}
                className={cn(
                  "flex items-center gap-3 cursor-pointer transition-all p-2 rounded-md",
                  activeItem?.title === item.title
                    ? "bg-gray-100"
                    : "hover:bg-gray-100"
                )}
                onMouseEnter={() => {
                  setActiveItem(item);
                  setActiveSub(null);
                }}
              >
                <div className="relative w-10 h-10 rounded-md overflow-hidden flex-shrink-0">
                  <Image
                    src={item.img || "/images/default-thumbnail.jpg"}
                    alt={item.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4
                    className={cn(
                      "!text-[13px] font-semibold uppercase",
                      activeItem?.title === item.title
                        ? "text-[#d5a249]"
                        : "text-gray-800"
                    )}
                  >
                    {item.title}
                  </h4>
                  {item.location && (
                    <p className="text-[11px] text-gray-500">{item.location}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* MIDDLE COLUMN: Hidden until a main item is selected */}
          {activeItem?.subItems?.length ? (
            <div className="w-[30%] flex flex-col justify-start p-10 gap-5 border-r border-gray-200 bg-white transition-all duration-300">
              {activeItem.subItems.map((sub) => (
                <div
                  key={sub.title}
                  onMouseEnter={() => setActiveSub(sub)}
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
          ) : null}

          {/* RIGHT COLUMN: Default image shown first, replaced when sub selected */}
          <div
            className={cn(
              activeItem ? "w-[35%]" : "flex-1",
              "relative h-full overflow-hidden rounded-r-md"
            )}
          >
            <Image
              key={activeSub?.title || activeItem?.title || "default"}
              src={
                activeSub?.img ||
                activeItem?.img ||
                link.items[0].img ||
                "/images/property/default.jpg"
              }
              alt={activeSub?.title || activeItem?.title || link.items[0].title}
              fill
              className="object-cover transition-transform duration-700 ease-in-out scale-105 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-6 text-white transition-opacity duration-500">
              <h3 className="text-lg font-semibold mb-1">
                {activeSub?.title ||
                  activeItem?.title ||
                  link.items[0].title}
              </h3>
              <p className="text-sm text-gray-200">
                {activeSub?.desc ||
                  activeItem?.location ||
                  link.items[0].location}
              </p>
            </div>
          </div>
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
