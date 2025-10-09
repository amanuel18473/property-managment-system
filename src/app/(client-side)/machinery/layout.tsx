import MachineryHeader from "@/components/layout/machinery-header";
import React from "react";

export default function MachineryLayout({
  sidebar,
  children,
}: {
  sidebar: React.ReactNode;
  children: React.ReactNode;
}) {
  if (false) {
    return (
      <div className="flex flex-col min-h-screen">
        <MachineryHeader />
        <div className="flex pt-16 sm:pt-20 flex-1">
          {sidebar}
          <main className="flex-1 px-2 sm:px-4 lg:px-6 py-4 sm:py-6 lg:py-8 w-full min-w-0">
            {children}
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center  py-4 sm:py-6 lg:py-8  ">
      <MachineryHeader />
      {children}
    </div>
  );
}
