'use client'

import { useState } from "react"
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Checkbox } from "@/components/ui/checkbox"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover"
import { CalendarIcon } from "lucide-react"
import { format } from "date-fns"

export default function Filter() {
  const [date, setDate] = useState<Date>()
  const [duration, setDuration] = useState([5])
  const [price, setPrice] = useState([500])

  return (
    <Card className="bg-[#151432] text-white border border-white/10 w-full md:w-[350px]">
      <CardHeader>
        <CardTitle className="text-xl">Find Your Perfect Space Trip</CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">
        
        {/* Destination */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Destination</label>
          <Select>
            <SelectTrigger className="bg-[#0c0b1e] border-white/20">
              <SelectValue placeholder="Select a planet" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="mars">Mars 🪐</SelectItem>
              <SelectItem value="moon">Moon 🌙</SelectItem>
              <SelectItem value="jupiter">Jupiter 🌌</SelectItem>
              <SelectItem value="saturn">Saturn 🛸</SelectItem>
              <SelectItem value="deep">Deep Space 🚀</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Duration */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Duration (Days)</label>
          <Slider value={duration} onValueChange={setDuration} max={30} min={1} step={1} />
          <p className="text-xs text-white/60">{duration} Days</p>
        </div>

        {/* Price */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Price Range ($)</label>
          <Slider value={price} onValueChange={setPrice} max={10000} min={100} step={100} />
          <p className="text-xs text-white/60">${price}</p>
        </div>

        {/* Experience */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Experience Type</label>
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <Checkbox id="spacewalk" /> 
              <label htmlFor="spacewalk" className="text-sm">Spacewalk 👨‍🚀</label>
            </div>
            <div className="flex items-center gap-2">
              <Checkbox id="gravity" /> 
              <label htmlFor="gravity" className="text-sm">Zero Gravity 🪐</label>
            </div>
            <div className="flex items-center gap-2">
              <Checkbox id="simulation" /> 
              <label htmlFor="simulation" className="text-sm">Virtual Simulation 🎮</label>
            </div>
          </div>
        </div>

        {/* Date Picker */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Date</label>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="w-full justify-start bg-[#0c0b1e] text-white border-white/20">
                <CalendarIcon className="mr-2 h-4 w-4" />
                {date ? format(date, "PPP") : <span>Pick a date</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0 bg-[#151432] border-white/10">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>

      </CardContent>

      <CardFooter>
        <Button className="w-full bg-purple-500 hover:bg-purple-600">Apply Filters 🚀</Button>
      </CardFooter>
    </Card>
  )
}