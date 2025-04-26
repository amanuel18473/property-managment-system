import { Agent } from "@/type/property"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export const ContactAgent = ({ agent }: { agent: Agent }) => (
  <Card className="max-w-md mt-8">
    <CardContent className="space-y-3 p-4">
      <h3 className="font-semibold text-lg">Contact Information</h3>
      <p className="text-sm">{agent.name}</p>
      <p className="text-sm text-gray-600">{agent.phone}</p>
      <p className="text-sm text-gray-600">{agent.email}</p>
      <p className="text-sm text-gray-600">{agent.company}</p>
      <Input placeholder="Your Name" />
      <Input placeholder="Your Email" />
      <Input placeholder="Message" />
      <Button className="w-full">Request Exploration</Button>
    </CardContent>
  </Card>
)
