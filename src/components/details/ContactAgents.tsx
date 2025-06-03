import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Property } from "@/types/property.type";

// Accepts agent object from property
export const ContactAgent = ({ agent }: { agent: any | undefined }) => {
  // Default values when agent is null
  const defaultAgent = {
    name: "Trust Property",
    email: "trust@gmail.com",
    phone: "+251912345677",
    profilePicture: "/images/default-avatar.png",
    role: "Sale Officer"
  };

  // Use agent data if available, otherwise use defaults
  const name = agent?.name || defaultAgent.name;
  const email = agent?.contact?.email || defaultAgent.email;
  const phone = agent?.contact?.phone || defaultAgent.phone;
  const profilePicture = "/images/default-avatar.png";
  const role = defaultAgent.role;

  return (
    <Card className="w-full mt-4 sm:mt-8">
      <CardContent className="space-y-3 p-4 sm:p-6">
        <h3 className="font-semibold text-base sm:text-lg text-primary-yellow">
          Contact Information
        </h3>
        <div className="flex items-center gap-3 sm:gap-4">
          <Avatar className="h-12 w-12 sm:h-16 sm:w-16">
            <AvatarImage src={profilePicture} alt={name} />
            <AvatarFallback>{name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-medium">{name}</p>
            <p className="text-xs sm:text-sm text-gray-600">
              {role}
            </p>
          </div>
        </div>
        <div className="space-y-1">
          <p className="text-xs sm:text-sm text-gray-600">{email}</p>
          <p className="text-xs sm:text-sm text-gray-600">{phone}</p>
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
