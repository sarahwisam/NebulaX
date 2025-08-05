'use client'

import Image from 'next/image'
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator";
import Crew from './Crew';
export default function ABOUT() {
  return (
    <section className="bg-black min-h-screen text-white">
      
      {/* Hero Section */}
      <div className="relative w-full h-[300px] md:h-[700px] flex items-center justify-center overflow-hidden mt-[150px]">
        <video
          src="/galaxy2.mp4"
          loop
        autoPlay
        muted
          className="object-cover opacity-50 h-[500px] w-[1000px] -ml-[370px] rounded-lg mt-[50px] max-md:-ml-[460px]"
        />
        <h1 className="text-4xl md:text-6xl font-bold text-purple-400 z-10 drop-shadow-lg -mt-[610px] -ml-[620px]">
          About Us
        </h1>
      </div>

      <div className="px-6 md:px-16 py-10 space-y-16">

        {/* Our Story */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-2xl font-bold mb-4">Our Story</h2>
            <p className="text-white/80 leading-relaxed">
              We started as dreamers who wanted to make space travel accessible to everyone.
              What began as a small group of enthusiasts has now become a leading organization
              dedicated to making interstellar journeys a reality. From planning to execution,
              our mission has always been to push the limits of human exploration.
            </p>
          </div>
          <Image
            src="/sana.jpg"
            alt="Astronaut"
            width={400}
            height={400}
            className="mx-auto ml-[150px] max-md:-ml-[1px]"
          />
        </div>
        <Separator className="my-6" />

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="bg-[#151432] border border-white/10">
            <CardContent className="p-6">
              <h3 className="text-xl font-bold text-purple-400 mb-2">Our Mission</h3>
              <p className="text-white/80">
                To make space travel safe, exciting, and accessible for everyone on Earth.
              </p>
            </CardContent>
          </Card>
          <Card className="bg-[#151432] border border-white/10">
            <CardContent className="p-6">
              <h3 className="text-xl font-bold text-purple-400 mb-2">Our Vision</h3>
              <p className="text-white/80">
                To explore distant galaxies and create unforgettable experiences for generations to come.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Our Crew */}
        <div>
         
<Crew/>




        </div>

        {/* Join Us */}
        <div className="text-center mt-12">
          <p className="text-lg text-white/80 mb-4">
            The universe is infinite, and so is our passion for exploration.
          </p>
          <Button className="bg-purple-500 hover:bg-purple-600 text-lg px-6 py-4">
            Join Our Mission
          </Button>
        </div>
     <Separator className="my-6" />

      </div>
    </section>
  )
}