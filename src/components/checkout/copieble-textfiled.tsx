import { useState, useEffect } from "react";
import { CheckCircle2, ClipboardCopy } from "lucide-react";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

interface CopyableFieldProps {
  label: string;
  value: string;
  className?: string;
}

export function CopyableField({
  label,
  value,
  className = "",
}: CopyableFieldProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      toast.success(`${label} copied to clipboard`);
    } catch (error) {
      toast.error("Failed to copy to clipboard");
    }
  };

  useEffect(() => {
    if (copied) {
      const timer = setTimeout(() => setCopied(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [copied]);

  return (
    <div className={`space-y-2 ${className}`}>
      <Label className="text-sm font-medium">{label}</Label>
      <div className="flex items-center gap-2 p-3 bg-gradient-to-r from-muted/50 to-accent/30 rounded-lg border border-border/50">
        <span className="text-sm font-mono flex-1 select-all">{value}</span>
        <button
          onClick={handleCopy}
          className="flex-shrink-0 p-1.5 text-primary hover:text-primary/80 hover:bg-primary/10 rounded-md transition-all duration-200"
          title={`Copy ${label.toLowerCase()}`}
        >
          {copied ? (
            <CheckCircle2 className="h-4 w-4 text-green-600" />
          ) : (
            <ClipboardCopy className="h-4 w-4" />
          )}
        </button>
      </div>
    </div>
  );
}
