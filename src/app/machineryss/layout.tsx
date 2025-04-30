import MachineryHeader from "@/components/layout/machinery-header";
import MachinerySidebar from "@/components/layout/machinery-sidebar";

export default function MachineryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen">
      <MachineryHeader />
      <div className="flex pt-20 flex-1">
        <div>
          <MachinerySidebar />
        </div>
        <main className="flex-1 px-4 py-8">{children}</main>
      </div>
    </div>
  );
}
