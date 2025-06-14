import ImageWithFallback from "@/components/shared/image-with-fallback";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ChevronRight } from "lucide-react";
import React from "react";

const agents = [
  {
    name: "Sarah Johnson",
    role: "Senior Property Manager",
    image: "/images/agent-woman.png",
    bio: "With over 15 years of experience, Sarah specializes in luxury property management and client relations.",
  },
  {
    name: "Michael Chen",
    role: "Leasing Specialist",
    image: "/images/agent-man.png",
    bio: "Michael has helped hundreds of property owners find reliable tenants with his marketing expertise.",
  },
  {
    name: "Olivia Martinez",
    role: "Maintenance Coordinator",
    image: "/images/agent-woman.png",
    bio: "Olivia ensures all properties are maintained to the highest standards through her network of trusted contractors.",
  },
  {
    name: "James Wilson",
    role: "Financial Advisor",
    image: "/images/agent-man.png",
    bio: "James helps clients maximize returns on their property investments through strategic financial planning.",
  },
];

export default function Agents() {
  return (
    <section
      id="agents"
      className="container mx-auto px-4 py-20 bg-gradient-to-b from-white to-gray-50"
    >
      <div className="text-center mb-16">
        <div className="inline-block mb-4 bg-amber-50 text-amber-600 font-medium px-4 py-1.5 rounded-full text-sm tracking-wide border border-amber-100">
          Our Expert Team
        </div>
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-800 leading-tight">
          Meet Our Property Specialists
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
          Our team of dedicated professionals brings decades of combined
          experience to deliver exceptional property management services
          tailored to your needs.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
        {agents.map((agent, index) => (
          <Card
            key={index}
            className="border border-gray-100 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 group bg-white text-center"
          >
            <div className="flex justify-center pt-2">
              <Avatar className="size-48 border-4 border-white shadow-md">
                <AvatarImage
                  asChild
                  src={agent.image}
                  alt={`Photo of ${agent.name}`}
                >
                  <ImageWithFallback
                    fallbackSrc="/placeholder-agent.svg"
                    src={agent.image}
                    alt={agent.name}
                    className="object-cover"
                    width={96}
                    height={96}
                  />
                </AvatarImage>
                <AvatarFallback>
                  {agent.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
            </div>

            <CardContent className="p-6">
              <h3 className="text-lg font-semibold mt-4 text-gray-800">
                {agent.name}
              </h3>
              <p className="text-amber-600 font-medium text-sm tracking-wide mb-3">
                {agent.role}
              </p>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                {agent.bio}
              </p>

              <button className="mt-2 text-amber-600 font-medium text-sm flex items-center justify-center gap-1 hover:gap-2 transition-all group-hover:text-amber-700">
                Contact {agent.name.split(" ")[0]}
                <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
