// components/ui/action-buttons.tsx
"use client";

import React from "react";
import { Edit2, Trash2 } from "lucide-react";

interface ActionButtonsProps {
  onEdit: () => void;
  onDelete: () => void;
  editColor?: string;
  deleteColor?: string;
}

export function ActionButtons({
  onEdit,
  onDelete,
  editColor = "text-blue-600 hover:bg-blue-50",
  deleteColor = "text-red-600 hover:bg-red-50",
}: ActionButtonsProps) {
  return (
    <div className="flex space-x-2">
      <button
        onClick={onEdit}
        className={`p-2 ${editColor} rounded-lg transition-colors`}
      >
        <Edit2 size={16} />
      </button>
      <button
        onClick={onDelete}
        className={`p-2 ${deleteColor} rounded-lg transition-colors`}
      >
        <Trash2 size={16} />
      </button>
    </div>
  );
}
