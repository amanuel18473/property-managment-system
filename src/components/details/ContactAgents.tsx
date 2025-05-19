import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

// Accepts agency object from property, maps to agent fields for display
export const ContactAgent = ({ agent }: { agent: any }) => {
  // Map backend agency to agent fields
  const name = agent.fullName || agent.name || "";
  const email = agent.email || "Not Provided";
  const phone = agent.phone || "Not Provided";
  const profilePicture = agent.profilePicture || "/images/default-avatar.png";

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
              {agent.role || "Sale Officer"}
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
