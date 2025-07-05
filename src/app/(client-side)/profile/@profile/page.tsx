"use client";
import ImageWithFallback from "@/components/shared/image-with-fallback";
import { Input } from "@/components/ui/input";
import { useAuthStore } from "@/stores/authStore";
import { Edit2, Mail, MapPin, Phone } from "lucide-react";

export default function ProfileSection() {
  const user = useAuthStore((state) => state.user);
  const updateProfileAvatar = useAuthStore(
    (state) => state.updateProfileAvatar
  );

  return (
    <div className="flex flex-col items-center text-center gap-2">
      <div className="relative">
        <div className="size-36 rounded-full shadow-lg overflow-hidden relative">
          <ImageWithFallback
            src={user?.avator?.url || "/placeholder.svg"}
            alt="Profile Image"
            fill
            className="object-cover w-full h-full rounded-full"
          />
        </div>

        <label className="absolute bottom-2 right-2 size-10 rounded-full bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center shadow-md cursor-pointer border-2 border-yellow-400 transition">
          <Edit2 className="size-4" />
          <Input
            type="file"
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) updateProfileAvatar(file);
            }}
            className="hidden"
          />
        </label>
      </div>

      <div className="space-y-1 w-full">
        <h2 className="text-xl font-extrabold text-gray-900 mb-1 tracking-tight">
          {user?.fullName
            .split(" ")
            .map((name) => name.slice(0, 1).toUpperCase() + name.slice(1))
            .join(" ")}
        </h2>

        <div className="space-y-1 text-sm">
          <div className="flex  items-center gap-3 p-1.5 rounded-lg hover:bg-blue-50 transition-colors group">
            <div className="bg-blue-100 p-2 rounded-full group-hover:bg-blue-200 transition-colors">
              <MapPin className="size-3.5 text-blue-600" />
            </div>
            <span className="text-gray-700 font-medium">
              {user?.address || "Addis Ababa"}
            </span>
          </div>

          <div className="flex w items-start gap-3 p-2 rounded-lg hover:bg-blue-50 transition-colors group">
            <div className="bg-blue-100 p-2 rounded-full group-hover:bg-blue-200 transition-colors">
              <Mail className="size-3.5 text-blue-600" />
            </div>
            <span className="text-gray-700 font-medium line-clamp-3 break-words">
              {user?.email}
            </span>{" "}
          </div>
          {/* <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-blue-50 transition-colors group">
            <div className="bg-blue-100 p-2 rounded-full group-hover:bg-blue-200 transition-colors">
              <Phone className="size-3.5 text-blue-600" />
            </div>
            <span className="text-gray-700 font-medium">
              {user?.phoneNumber || "0911234565"}
            </span>
          </div> */}
        </div>
      </div>
    </div>
  );
}
