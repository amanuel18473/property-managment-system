import ImageWithFallback from "@/components/shared/image-with-fallback";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import React from "react";

const agents = [
  {
    name: "Lidiya Getu",
    role: "General Manager",
    image: "/images/agent/Lidiya.jpg",
    bio: `Lidiya brings over 5 years of leadership. She excels at building strategic partnerships and driving growth,
     ensuring every client enjoys personalized, high-quality service.
     Her hands-on approach and keen eye for opportunity have transformed underperforming portfolios into thriving, fully leased properties.`,
  },
  {
    name: "Helina Admasu",
    role: "Marketing Manager",
    image: "/images/agent/Helina.jpg",
    bio: `Helina's creative vision and data-driven campaigns have attracted hundreds of qualified tenants to our properties.
     With a background in digital advertising and brand storytelling, she knows exactly how to showcase each listing's 
     best features whether it's a cozy apartment or a sleek office space so vacancies get filled faster and with ideal tenants.`  },
  {
    name: "Yohannes Zemedu",
    role: "Operational Manager",
    image: "/images/agent/yohans.JPG",
    bio:`Yohannes is the engine that keeps our day-to-day running smoothly. 
    From fine-tuning our maintenance workflows to implementing cutting-edge management software, 
    he ensures every tenant request and owner need is handled with efficiency and care. His dedication to process 
    excellence means fewer headaches and more peace of mind for everyone we serve.`  },
  // {
  //   name: "James Wilson",
  //   role: "Financial Advisor",
  //   image: "/images/agent-man.png",
  //   bio: "James helps clients maximize returns on their property investments through strategic financial planning.",
  // },
];

export default function Agents() {
  return (
    <section
      id="agents"
      className="container mx-auto px-6  md:px-16 lg:px-20 hd:px-28 wxga:px-32 xl:px-40 py-20"
    >
      <div className="text-start mb-16">
        <div className="inline-block mb-4 bg-amber-50 text-amber-600 font-medium px-4 py-1.5 rounded-full text-sm tracking-wide border border-amber-100">
          Our Expert Team
        </div>
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-800 leading-tight">
          Meet Our Property Specialists
        </h2>
        <p className=" text-start text-gray-600 max-w-sm text-base md:text-lg tracking-tight">
          Our team of dedicated professionals brings decades of combined
          experience to deliver exceptional property management services
          tailored to your needs.
        </p>
      </div>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {agents.map((agent, index) => (
          <Card
            key={index}
            className="border border-gray-100 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 group bg-white text-center"
          >
            <div className="flex justify-center pt-6">
              <div className="relative h-40 w-40 overflow-hidden rounded-full border-4 border-white">
                <ImageWithFallback
                  fallbackSrc="/placeholder-agent.svg"
                  src={agent.image}
                  alt={agent.name}
                  className="object-cover object-top"
                  fill
                />
              </div>
            </div>

            <CardContent className="p-6">
              <div className="text-center mb-4">
                <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-primary-yellow transition-colors duration-300">
                  {agent.name}
                </h3>
                <p className="text-primary-yellow font-semibold text-sm uppercase tracking-wider">
                  {agent.role}
                </p>
              </div>

              <p className="text-center text-gray-600 text-sm leading-relaxed min-h-[120px]">
                {agent.bio}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
