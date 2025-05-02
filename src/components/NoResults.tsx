import Lottie from "lottie-react";
import { SearchX } from "lucide-react";

export default function NoResults() {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="w-64 h-64 flex items-center justify-center">
        <SearchX className="w-32 h-32 text-gray-400" />
      </div>
      <h3 className="text-xl font-semibold text-gray-700 mt-4">No Properties Found</h3>
      <p className="text-gray-500 mt-2">Try adjusting your filters to find what you're looking for</p>
    </div>
  );
} 