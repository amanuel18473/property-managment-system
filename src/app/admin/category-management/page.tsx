import { CategoryManagement } from "@/components/admin/category-management";
import { Suspense } from "react";

export default function CategoryManagementPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <div className="container mx-auto py-6 px-4 md:px-6 lg:px-8 max-w-7xl">
        <CategoryManagement />
      </div>
    </Suspense>
  );
} 