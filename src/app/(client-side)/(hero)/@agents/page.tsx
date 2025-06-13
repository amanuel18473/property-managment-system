import ImageWithFallback from "@/components/shared/image-with-fallback";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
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
            className="border p-0 border-gray-100 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 group overflow-hidden bg-white"
          >
            <CardHeader className="w-full h-72 relative overflow-hidden">
              <ImageWithFallback
                src={agent.image}
                fallbackSrc="/placeholder-agent.svg"
                fill
                alt={`Photo of ${agent.name}`}
                className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/10 z-10" />
            </CardHeader>

            <CardContent className="p-6 md:p-7">
              <h3 className="text-xl font-semibold mb-1 text-gray-800">
                {agent.name}
              </h3>
              <p className="text-amber-600 font-medium mb-3 text-sm tracking-wide">
                {agent.role}
              </p>
              <p className="text-gray-600 text-sm leading-relaxed">
                {agent.bio}
              </p>
              <button className="mt-5 text-amber-600 font-medium text-sm flex items-center gap-1 hover:gap-2 transition-all group-hover:text-amber-700">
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
