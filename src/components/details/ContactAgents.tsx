import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { User } from "@/types/user.type";

// Accepts agent object from property
export const ContactAgent = ({ agent }: { agent: User | undefined }) => {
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

        <Textarea
          placeholder="Message"
          className="min-h-[120px] sm:min-h-[150px] resize-none text-sm"
          maxLength={500}
        />
        <Button className="w-full sm:w-auto bg-primary-yellow hover:bg-yellow-600 transition-colors">
          Submit
        </Button>
      </CardContent>
    </Card>
  );
};
