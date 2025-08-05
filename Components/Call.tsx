// components/cta-section.tsx

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import Image from "next/image";

export default function Call() {
  return (
    <section className="py-24 px-10 bg-black flex justify-center items-center bg-background">
      <Card className=" w-[1200px] grid grid-cols-1 md:grid-cols-2 overflow-hidden shadow-2xl rounded-2xl border-0 mt-[200px] h-[600px]">
        
        {/* Image section */}
        <div className="relative h-64 md:h-auto">
          <Image
            src="/soso4.jpg" // Make sure the image exists in public/
            alt="Rocket Launch"
            width={600}
            height={500}
            className="object-cover"
          />
        </div>

        {/* Text content */}
        <CardContent className="flex flex-col justify-center gap-6 bg-purple-700 from-indigo-800 to-indigo-600 text-white p-10 max-md:h-[900px]">
          <Badge variant="secondary" className="w-fit text-indigo-900 font-semibold text-sm max-md:-mt-[570px]">Ready to Launch?</Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-black">Your journey to space starts here</h2>
          <p className="text-base md:text-lg opacity-90 text-black">
            Embark on the adventure of a lifetime. Discover breathtaking destinations beyond Earth.
          </p>
          <Link href="/Trip">
            <Button variant="secondary" className="text-indigo-900 font-semibold px-6 py-5 text-base md:text-lg">
              Explore Trips
            </Button>
          </Link>
        </CardContent>
      </Card>
    </section>
  );
}