import { ChevronDown } from "lucide-react";

export default function LanguageChoice() {
  return (
    <div className="relative group cursor-pointer">
      <div className="flex items-center gap-1 group-hover:text-primary-yellow transition-colors duration-200">
        <span className="text-base font-medium">EN</span>
        <ChevronDown size={18} />
      </div>
      <ul className="absolute top-full mt-2 right-0 bg-white text-black shadow-md rounded-md hidden group-hover:block">
        <li className="px-4 py-2 hover:bg-gray-100">EN</li>
        <li className="px-4 py-2 hover:bg-gray-100">አማ</li>
      </ul>
    </div>
  );
}
