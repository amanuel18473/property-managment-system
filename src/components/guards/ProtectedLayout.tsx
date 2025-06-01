// app/(protected)/layout.tsx or page.tsx (depending on use case)
import RouteGuard from "@/components/RouteGuard";

interface LayoutProps {
  children: React.ReactNode;
  searchParams: Record<string, string>;
}

export default function ProtectedLayout({
  children,
  searchParams,
}: LayoutProps) {
  // This code runs on the server
  const pathname = "/your-current-server-path"; // OR use next/headers

  return (
    <RouteGuard pathname={pathname} searchParams={searchParams}>
      {children}
    </RouteGuard>
  );
}
