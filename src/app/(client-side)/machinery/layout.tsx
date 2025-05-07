import MachineryHeader from "@/components/layout/machinery-header";

import React from "react";

export default function MachineryLayout({
  sidebar,
  children,
}: {
  sidebar: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen">
      <MachineryHeader />
      <div className="flex pt-20 flex-1">
        {sidebar}
        <main className="flex-1 px-4 py-8">{children}</main>
      </div>
    </div>
  );
}
