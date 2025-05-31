"use client";
import { Button } from "@/components/ui/button";
import AuthContext from "@/context/authContext";
import { Avatar, AvatarFallback, AvatarImage } from "@radix-ui/react-avatar";
import { Edit2, Mail, MapPin, Phone } from "lucide-react";
import React, { useContext } from "react";

export default function ProfileSection() {
  const { user } = useContext(AuthContext);
  return (
    <div className="flex flex-col items-center text-center gap-2">
      <div className="relative group">
        <Avatar className="h-36 w-36 rounded-full overflow-hidden shadow-lg transition-transform duration-300 group-hover:scale-105">
          <AvatarImage
            src="/placeholder.jpg"
            alt="Profile"
            className="object-cover w-full h-full"
          />
          <AvatarFallback className="bg-blue-200 text-blue-700 text-3xl font-extrabold">
            {user?.fullName &&
              user?.fullName
                .split(" ")
                .map((word) => word[0])
                .join("")}
          </AvatarFallback>
        </Avatar>
        <div className="absolute bottom-3 right-3 w-4 h-4 bg-green-500 border-2 border-white rounded-full shadow-md"></div>

        <Button
          size="icon"
          className="absolute bottom-2 right-2 size-10 rounded-full bg-blue-600 hover:bg-blue-700 text-white shadow-md transition-all duration-300 border-2 border-white"
        >
          <Edit2 className="size-4" />
        </Button>
      </div>

      <div className="space-y-1 w-full">
        <h2 className="text-xl font-extrabold text-gray-900 mb-1 tracking-tight">
          {user?.fullName}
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

          <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-blue-50 transition-colors group">
            <div className="bg-blue-100 p-2 rounded-full group-hover:bg-blue-200 transition-colors">
              <Mail className="size-3.5 text-blue-600" />
            </div>
            <span className="text-gray-700 font-medium">{user?.email}</span>
          </div>
          <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-blue-50 transition-colors group">
            <div className="bg-blue-100 p-2 rounded-full group-hover:bg-blue-200 transition-colors">
              <Phone className="size-3.5 text-blue-600" />
            </div>
            <span className="text-gray-700 font-medium">
              {user?.phone || "0911234565"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
