// components/ui/page-header.tsx
"use client";

import React from "react";
import { Plus, LucideIcon } from "lucide-react";

interface PageHeaderProps {
  title: string;
  icon: LucideIcon;
  onAddClick: () => void;
  addButtonText: string;
  iconColor?: string;
  buttonColor?: string;
}

export function PageHeader({
  title,
  icon: Icon,
  onAddClick,
  addButtonText,
  iconColor = "text-primary",
  buttonColor = "bg-primary hover:bg-primary/90",
}: PageHeaderProps) {
  return (
    <div className="flex justify-between items-center">
      <div className="flex items-center space-x-3">
        <Icon className={iconColor} size={24} />
        <h2 className="text-2xl font-bold text-foreground">{title}</h2>
      </div>
      <button
        onClick={onAddClick}
        className={`flex items-center space-x-2 ${buttonColor} text-primary-foreground px-4 py-2 rounded-lg transition-colors shadow-sm`}
      >
        <Plus size={20} />
        <span>{addButtonText}</span>
      </button>
    </div>
  );
}
