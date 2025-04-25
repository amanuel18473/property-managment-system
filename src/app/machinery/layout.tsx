import HeroFooter from "@/components/hero-footer";
import MachineryHeader from "@/components/machinery-header";
import MachinerySidebar from "@/components/machinery-sidebar";

export default async function MachineryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="w-full min-h-screen">
      <MachinerySidebar />
      <MachineryHeader />
      <div className="pl-64 pt-20 overflow-clip">
        <div className="px-4 py-8">{children}</div>
        <HeroFooter />
      </div>
    </main>
  );
}
