'use client';
import Image from 'next/image';
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

const features = [
  {
    id: "01",
    title: "Where It All Begins",
    description: " A glimpse of our origin — Earth bathed in the golden glow of the Sun, the cradle of human ambition. ",
    image: "/soso1.jpg",
  },
  {
    id: "02",
    title: "The Human Explorer",
    description: " Beyond boundaries, one step at a time. A symbol of courage drifting through the unknown.",
    image: "/soso3.jpg",
  },
  {
    id: "03",
    title: "Voyage into The Infinite",
    description: "An engineered marvel soaring across galaxies, carrying dreams beyond our skies. ",
    image: "/soso2.jpg",
  },
];

export default function Feature() {
  return (
    <section className="bg-black py-16 text-white px-6 md:px-16 top-[800px] -mt-[50px]">
      <h2 className="text-center text-3xl font-bold mb-12 text-purple-500">Our Features</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 ">
        {features.map((feature) => (
          <Card key={feature.id} className="bg-purple-700 border border-white/10 shadow-md hover:shadow-lg transition duration-300 text-center px-4 pt-8 pb-6">
            <div className="flex justify-center mb-4 relative rounded-lg">
              <div className=" border-2 border-[#c084fc] rounded-lg">
                <Image
                  src={feature.image}
                  alt={feature.title}
                  width={80}
                  height={30}
                  className="object-contain rounded-lg"
                />
              </div>
            </div>
            <CardContent>
              <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
              <p className="text-sm text-black/80 mb-4">
                <span className="font-bold text-black">{feature.id} </span>
                {feature.description}
              </p>
              <div className="flex items-center justify-center text-black font-bold text-sm cursor-pointer hover:underline">
                READ MORE <ArrowRight className="ml-2 h-4 w-4" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}