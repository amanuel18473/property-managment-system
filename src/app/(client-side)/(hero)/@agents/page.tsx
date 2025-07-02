import ImageWithFallback from "@/components/shared/image-with-fallback";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ChevronRight } from "lucide-react";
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

              {/* <div className="space-y-3">
                    <button className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg group/btn">
                      <div className="flex items-center justify-center gap-2">
                        <Phone className="w-4 h-4 group-hover/btn:rotate-12 transition-transform duration-300" />
                        <span>Call {agent.name.split(" ")[0]}</span>
                      </div>
                    </button>

                    <button className="w-full border-2 border-gray-200 hover:border-amber-300 text-gray-700 hover:text-amber-600 font-semibold py-3 px-4 rounded-xl transition-all duration-300 group/btn bg-white/50 backdrop-blur-sm">
                      <div className="flex items-center justify-center gap-2">
                        <Mail className="w-4 h-4 group-hover/btn:scale-110 transition-transform duration-300" />
                        <span>Send Email</span>
                        <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-300" />
                      </div>
                    </button>
                  </div> */}
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
