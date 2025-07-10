import ImageWithFallback from "@/components/shared/image-with-fallback";
import { Card, CardContent } from "@/components/ui/card";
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
     best features whether it's a cozy apartment or a sleek office space so vacancies get filled faster and with ideal tenants.`,
  },
  {
    name: "Yohannes Zemedu",
    role: "Operational Manager",
    image: "/images/agent/yohans.JPG",
    bio: `Yohannes is the engine that keeps our day-to-day running smoothly. 
    From fine-tuning our maintenance workflows to implementing cutting-edge management software, 
    he ensures every tenant request and owner need is handled with efficiency and care. His dedication to process 
    excellence means fewer headaches and more peace of mind for everyone we serve.`,
  },
];

export default function Agents() {
  return (
    <section id="agents" className="w-full hd:px-10 py-12 md:py-20">
      <div className="container mx-auto px-4 md:px-10 lg:px-20">
        <h2 className="text-3xl md:text-4xl font-bold text-left text-primary-yellow mb-2">
          Meet our Agents
        </h2>
        <p className="text-base md:text-lg text-left text-black mb-8 font-medium">
          Here are our experienced agents that you find simply
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mt-20 mb-8">
          {agents.map((agent, index) => (
            <Card
              key={index}
              className="rounded-2xl shadow-md bg-white border border-gray-200 grid grid-rows-1h-full px-0 pt-0 pb-4"
            >
              <div className="flex justify-center -mt-8 mb-2">
                <div className="relative h-40 w-40 rounded-full overflow-hidden shadow-lg border-4 border-white bg-gray-100">
                  <ImageWithFallback
                    fallbackSrc="/placeholder-agent.svg"
                    src={agent.image}
                    alt={agent.name}
                    className="object-top object-cover"
                    fill
                  />
                </div>
              </div>
              <CardContent className="px-6 pt-2 pb-0 flex-1 flex flex-col justify-between">
                <div className="mb-2 text-left">
                  <h3 className="text-lg font-bold text-gray-900 mb-0">
                    {agent.name}
                  </h3>
                  <p className="text-gray-500 text-sm font-medium mb-2">
                    {agent.role}
                  </p>
                </div>
                <div className="text-justify hyphens-auto text-gray-600 text-base font-poppins leading-relaxed mb-4 min-h-[60px]">
                  {agent.bio}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
