'use client'

import Image from 'next/image'
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Calendar, Users, DollarSign } from "lucide-react"
import { useState } from 'react'
import { Separator } from "@/components/ui/separator";

export default function BookingC() {
  const pricePerPerson = 5000
  const [travelers, setTravelers] = useState(1)

  return (
    <section className="bg-black min-h-screen text-white px-6 md:px-16 py-10 mt-[100px] ">

      {/* عنوان الصفحة */}
      <h1 className="text-3xl font-bold mb-8 text-center text-purple-400">Book Your Space Trip </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        
        {/* قسم معلومات الرحلة */}
        <Card className="bg-[#151432] border border-white/10 md:col-span-1">
          <Image
            src="/smra.jpg"
            alt="Mars Adventure"
            width={500}
            height={500}
            className="w-full h-59 object-cover rounded-t-lg"
          />
          <CardContent className="p-6 space-y-3">
            <h2 className="text-xl font-bold text-purple-400">Mars Adventure</h2>
            <div className="flex items-center gap-2">
              <Calendar className="text-purple-400" size={20} />
              <p className='text-white'>14 Days</p>
            </div>
            <div className="flex items-center gap-2">
              <Users className="text-purple-400" size={20} />
              <p className='text-white' >Seats Available: 20</p>
            </div>
            <div className="flex items-center gap-2">
              <DollarSign className="text-purple-400" size={20} />
              <p className='text-white' >${pricePerPerson} per person</p>
            </div>
          </CardContent>
        </Card>

        {/* نموذج الحجز */}
        <Card className="bg-[#151432] border border-white/10 md:col-span-2">
          <CardContent className="p-6 space-y-4">
            <h2 className="text-lg font-bold mb-4 text-purple-400">Booking Information</h2>
            
            <div>
              <Label htmlFor="name"className='text-white' >Full Name</Label>
              <Input id="name" placeholder="Enter your full name" className="bg-[#0c0b1e] border-white/20 text-white" />
            </div>

            <div>
              <Label htmlFor="email" className='text-white'>Email</Label>
              <Input id="email" type="email" placeholder="Enter your email" className="bg-[#0c0b1e] border-white/20 text-white" />
            </div>

            <div>
              <Label htmlFor="phone" className='text-white' >Phone Number</Label>
              <Input id="phone" placeholder="+123 456 789" className="bg-[#0c0b1e] border-white/20 text-white" />
            </div>

            <div>
              <Label htmlFor="travelers" className='text-white' >Number of Travelers</Label>
              <Input
                id="travelers"
                type="number"
                min="1"
                value={travelers}
                onChange={(e) => setTravelers(Number(e.target.value))}
                className="bg-[#0c0b1e] border-white/20 text-white"
              />
            </div>

            <div>
              <Label htmlFor="date"  className='text-white'    >Trip Date</Label>
              <Input id="date" type="date" className="bg-[#0c0b1e] border-white/20 text-white" />
            </div>

            {/* السعر الكلي */}
            <div className="mt-6 p-4 bg-[#0c0b1e] border border-purple-500 rounded-lg text-center">
              <p className="text-lg">Total Price:</p>
              <p className="text-2xl font-bold text-purple-400">
                ${pricePerPerson * travelers}
              </p>
            </div>

            {/* زر التأكيد */}
            <Button className="w-full bg-purple-400 hover:bg-purple-700 text-lg mt-4">
              Confirm Booking
            </Button>
          </CardContent>
        </Card>

      </div>
<Separator className="my-6 mt-[100px]" />


    </section>
  )
}