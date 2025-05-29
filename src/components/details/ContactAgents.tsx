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
    <Card className="max-w-md mt-8">
      <CardContent className="space-y-3 p-4">
        <h3 className="font-semibold text-lg text-primary-yellow">
          Contact Information
        </h3>
        <div className="flex items-center gap-4">
          <Avatar className="h-16 w-16">
            <AvatarImage src={profilePicture} alt={name} />
            <AvatarFallback>{name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-medium">{name}</p>
            <p className="text-sm text-gray-600">
              {role}
            </p>
          </div>
        </div>
        <p className="text-sm text-gray-600">{email}</p>
        <p className="text-sm text-gray-600">{phone}</p>

        <Textarea
          placeholder="Message"
          className="min-h-[150px] resize-none"
          maxLength={500}
        />
        <Button className="w-10px bg-primary-yellow">Submit</Button>
      </CardContent>
    </Card>
  );
};
