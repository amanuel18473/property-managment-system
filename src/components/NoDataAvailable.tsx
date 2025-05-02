import { FileQuestion } from "lucide-react";

export default function NoDataAvailable() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] py-12">
      <div className="w-32 h-32 flex items-center justify-center text-gray-400">
        <FileQuestion className="w-24 h-24" />
      </div>
      <h3 className="text-xl font-semibold text-gray-700 mt-4">No Data Available</h3>
      <p className="text-gray-500 mt-2">The property information you're looking for is not available</p>
    </div>
  );
} 