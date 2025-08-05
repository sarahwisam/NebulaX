'use client'

import Image from 'next/image'
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, DollarSign, Users } from "lucide-react"
import { Separator } from "@/components/ui/separator";
import Link from 'next/link'
export default function Detail() {
  return (
    <section className="bg-black min-h-screen text-white px-6 md:px-24 py-10 mt-[100px]">
      
      {/* صورة الهيرو */}
      <div className="relative w-full h-[600px] mb-10 rounded-lg overflow-hidden shadow-lg bg-black max-md:h-[400px]">
        <Image
          src="/naba2.jpg" // صورة الرحلة
          alt="Mars Adventure"
          width={700}
          height={900}
          className="object-cover ml-[330px] mt-[30px] max-md:-ml-[10px]"
        />
        <div className="absolute inset-0 bg-black/40 flex justify-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white drop-shadow-lg  ">
            Moon Adventure 
          </h1>
        </div>
      </div>

      {/* معلومات أساسية */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <Card className="bg-[#151432] border border-white/10">
          <CardContent className="flex items-center gap-4 p-6">
            <Calendar className="text-purple-400" size={28} />
            <div>
              <p className="text-sm text-white/70">Duration</p>
              <p className="text-lg font-bold text-white">14 Days</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-[#151432] border border-white/10">
          <CardContent className="flex items-center gap-4 p-6">
            <DollarSign className="text-purple-400" size={28} />
            <div>
              <p className="text-sm text-white/70">Price</p>
              <p className="text-lg font-bold text-white">$5000</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-[#151432] border border-white/10">
          <CardContent className="flex items-center gap-4 p-6">
            <Users className="text-purple-400" size={28} />
            <div>
              <p className="text-sm text-white/70">Seats Available</p>
              <p className="text-lg font-bold text-white">20 Seats</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* وصف الرحلة */}
      <div className="mb-10">
        <h2 className="text-2xl font-bold mb-4">About This Trip</h2>
        <p className="text-white/80 leading-relaxed">
          Embark on a breathtaking journey to the Red Planet. Witness the beauty of Martian landscapes, 
          explore ancient valleys, and enjoy the mesmerizing sunsets over the horizon of Mars. This trip 
          offers a once-in-a-lifetime experience to explore space like never before.
        </p>
      </div>

      {/* جدول الرحلة */}
      <div className="mb-10">
        <h2 className="text-2xl font-bold mb-4">Itinerary</h2>
        <ul className="list-disc pl-6 space-y-2 text-white/80">
          <li><span className="font-bold text-white">Day 1:</span> Departure from Earth and enter orbit.</li>
          <li><span className="font-bold text-white">Day 2-3:</span> Space travel with onboard activities.</li>
          <li><span className="font-bold text-white">Day 4:</span> Arrival on Mars and base camp setup.</li>
          <li><span className="font-bold text-white">Day 5-12:</span> Exploration, rover rides, and stargazing nights.</li>
          <li><span className="font-bold text-white">Day 13:</span> Return journey to Earth.</li>
          <li><span className="font-bold text-white">Day 14:</span> Arrival back on Earth.</li>
        </ul>
      </div>

      {/* زر الحجز */}
      <div className="flex justify-center">
        <Link href="/Booking">
        <Button size="lg" className="bg-purple-500 hover:bg-purple-600 text-lg px-8 py-6">
          Book Your Seat Now
        </Button>
        </Link>
      </div>
 <Separator className="my-6 mt-[50px]" />



    </section>




  )
}