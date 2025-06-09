"use client";

import { useState, useEffect, Suspense } from "react";
import { useTheme } from "@/hooks/useToggleTheme";
import { Header } from "@/components/admin/admin-header";
import { MobileSidebar } from "@/components/admin/mobile-sidebar";
import { Sidebar } from "@/components/admin/Sidebar";
import { ScrollArea } from "@radix-ui/react-scroll-area";
import ProtectedRoute from "@/components/guards/ProtectedRoute";

function AdminLayoutContent({ children }: { children: React.ReactNode }) {
  const { theme, toggleTheme } = useTheme();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setSidebarCollapsed(true);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleSidebar = () => setSidebarCollapsed(!sidebarCollapsed);

  return (
    <Suspense fallback={null}>
      <ProtectedRoute requireAdmin>
        <div className="grid grid-cols-[auto_1fr] grid-rows-[auto_1fr] h-screen w-screen overflow-hidden">
          {/* Sidebar - spans both rows */}
          <div className="row-span-2">
            <Sidebar
              sidebarCollapsed={sidebarCollapsed}
              toggleSidebar={toggleSidebar}
            />
            <MobileSidebar />
          </div>

          {/* Header - top row */}
          <div className="col-start-2 overflow-hidden">
            <Header theme={theme} toggleTheme={toggleTheme} />
          </div>

          {/* Main Content - bottom row */}
          <div className="col-start-2 row-start-2 overflow-hidden">
            <ScrollArea className="h-[calc(100vh-4rem)] w-full overflow-y-scroll">
              {children}
            </ScrollArea>
          </div>
        </div>
      </ProtectedRoute>
    </Suspense>
  );
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={null}>
      <AdminLayoutContent>{children}</AdminLayoutContent>
    </Suspense>
  );
}
