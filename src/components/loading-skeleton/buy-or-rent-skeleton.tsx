import { CardContent } from "../ui/card";

export default function BuyRentToggleSkeleton() {
  return (
    <CardContent className="flex gap-4 animate-pulse">
      <div className="flex gap-4 w-full">
        <div className="h-10 flex-1 rounded bg-gray-200" />
        <div className="h-10 flex-1 rounded bg-gray-200" />
      </div>
    </CardContent>
  );
}
