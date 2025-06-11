import ProtectedRoute from "@/components/guards/ProtectedRoute";

export default function CartLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ProtectedRoute>{children}</ProtectedRoute>;
}
