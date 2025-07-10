import { Building2, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { AdminNav } from "@/components/admin/admin-nav";

export function MobileSidebar() {
  return (
    <Sheet>
      <SheetTrigger asChild className="md:hidden">
        <Button
          variant="outline"
          size="icon"
          className="fixed left-4 top-4 z-40 rounded-full shadow-md"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-72 p-0">
        {/* Accessibility: SheetTitle (visually hidden) */}
        <SheetTitle>
          <span style={{ position: 'absolute', width: 1, height: 1, padding: 0, margin: -1, overflow: 'hidden', clip: 'rect(0,0,0,0)', whiteSpace: 'nowrap', border: 0 }}>
            Admin Navigation
          </span>
        </SheetTitle>
        <div className="p-4 border-b flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Building2 className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold tracking-tight text-primary">
              Admin Panel
            </span>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto h-[calc(100vh-180px)]">
          <AdminNav collapsed={false} />
        </div>
      </SheetContent>
    </Sheet>
  );
}
