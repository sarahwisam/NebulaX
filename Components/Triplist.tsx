'use client'

import Filter from './Filter'
import Image from 'next/image'
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator";
import Link from 'next/link'
// بيانات الرحلات
const trips = [
  {
    id: 1,
    title: "Mars Adventure",
    destination: "Mars 🪐",
    duration: "14 Days",
    price: 5000,
    image: "/mars2.jpg"
  },
  {
    id: 2,
    title: "Moon Expedition",
    destination: "Moon 🌙",
    duration: "7 Days",
    price: 2500,
    image: "/momo.jpg"
  },
  {
    id: 3,
    title: "Saturn Rings Tour",
    destination: "Saturn 🛸",
    duration: "21 Days",
    price: 8000,
    image: "/any2.jpg"
  }
]

export default function Triplist() {
  return (
    <section className="bg-black min-h-screen text-white px-6 md:px-16 py-10 mt-[100px]">
      <h1 className="text-3xl font-bold mb-8 text-center text-purple-400">Explore Your Next Space Adventure 🚀</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* الفلتر */}
        <div className="md:col-span-1">
          <Filter />
        </div>

        {/* قائمة الرحلات */}
        <div className="md:col-span-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trips.map((trip) => (
            <Card key={trip.id} className="bg-[#151432] text-white border border-white/10 hover:shadow-lg transition h-[450px]">
              <CardHeader className="p-0">
                <Image
                  src={trip.image}
                  alt={trip.title}
                  width={500}
                  height={100}
                  className="object-cover w-full h-[250px] rounded-t-lg"
                />
              </CardHeader>
              <CardContent className="p-4">
                <CardTitle className="text-lg mb-2">{trip.title}</CardTitle>
                <p className="text-sm text-white/70">{trip.destination}</p>
                <p className="text-sm text-white/70">{trip.duration}</p>
                <p className="text-sm text-purple-400 font-bold">${trip.price}</p>
              </CardContent>
              <CardFooter className="p-4">
              <Link href="/Booking">
                <Button className="w-full bg-purple-500 hover:bg-purple-600">Book Now</Button>
              </Link>
              </CardFooter>
            </Card>

               
          ))}
        </div>

        <Button className="w-full bg-purple-500 hover:bg-purple-600 ml-[720px] -mt-[120px]">View All</Button>

      </div>

          <Separator className="my-6" />



    </section>
  )
}