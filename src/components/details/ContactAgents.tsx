import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/authStore";
import { notificationService } from "@/services/notification-service";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { User } from "@/types/user.type";

// Accepts agent object from property
export const ContactAgent = ({ agent, propertyId }: { agent: User | undefined, propertyId: string }) => {
  // Default values when agent is null
  const defaultAgent = {
    fullName: "Trust Property",
    email: "trust@gmail.com",
    phoneNumber: "+251912345677",
    role: "agent"
  };

  // Use agent data if available, otherwise use defaults
  const fullName = agent?.fullName || defaultAgent.fullName;
  const email = agent?.email || defaultAgent.email;
  const phoneNumber = agent?.phoneNumber || defaultAgent.phoneNumber;
  const role = agent?.role || defaultAgent.role;
  const profilePicture = agent?.avator?.url || "/images/default-avatar.png";

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess(false);

    if (!isAuthenticated) {
      router.push("/login");
      return;
    }

    if (message.trim().length < 5) {
      setError("Message must be at least 5 characters long.");
      return;
    }

    setLoading(true);
    try {
      await notificationService.sendMessage({
        itemType: "Property",
        item: propertyId,
        message,
      });
      setSuccess(true);
      setMessage("");
    } catch (err: any) {
      setError(err?.response?.data?.message || "Failed to send message.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-full mt-4 sm:mt-8">
      <CardContent className="space-y-3 p-4 sm:p-6">
        <h3 className="font-semibold text-base sm:text-lg text-primary-yellow">
          Contact Information
        </h3>
        <div className="flex items-center gap-3 sm:gap-4">
          <Avatar className="h-12 w-12 sm:h-16 sm:w-16">
            <AvatarImage src={profilePicture} alt={fullName} />
            <AvatarFallback>{fullName.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-medium">{fullName}</p>
            <p className="text-xs sm:text-sm text-gray-600">
              {role}
            </p>
          </div>
        </div>
        <div className="space-y-1">
          <p className="text-xs sm:text-sm text-gray-600 break-all">{email}</p>
          <p className="text-xs sm:text-sm text-gray-600">{phoneNumber}</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-2">
          <Textarea
            placeholder="Message"
            className="min-h-[120px] sm:min-h-[150px] resize-none text-sm"
            maxLength={500}
            value={message}
            onChange={e => setMessage(e.target.value)}
            required
          />
          <Button
            className="w-full sm:w-auto bg-primary-yellow hover:bg-yellow-600 transition-colors"
            type="submit"
            disabled={loading}
          >
            {loading ? "Sending..." : "Submit"}
          </Button>
          {success && <div className="text-green-600 text-xs">Message sent successfully!</div>}
          {error && <div className="text-red-600 text-xs">{error}</div>}
        </form>
      </CardContent>
    </Card>
  );
};
