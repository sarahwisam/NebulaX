'use client'

import Image from 'next/image'
import { Card, CardContent } from "@/components/ui/card"

export default function Crew() {
  return (
    <section className="bg-[#0c0b1e] py-16 text-white px-6 md:px-16">
      <h2 className="text-3xl font-bold text-center mb-12">Our Crew</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Member 1 */}
        <Card className="bg-[#151432] border border-white/10 text-center p-6">
          <Image
            src="/soso3.jpg"
            alt="Crew Member 2"
            width={120}
            height={120}
            className="mx-auto rounded-full mb-4"
          />

          <CardContent>
            <h3 className="text-lg font-bold">Astronaut 1</h3>
            <p className="text-white/70">Space Explorer</p>
          </CardContent>
        </Card>

        {/* Member 2 */}
        <Card className="bg-[#151432] border border-white/10 text-center p-6">
          <Image
            src="/crew2.jpg"
            alt="Crew Member 2"
            width={120}
            height={120}
            className="mx-auto rounded-full mb-4"
          />
          <CardContent>
            <h3 className="text-lg font-bold">Astronaut 2</h3>
            <p className="text-white/70">Pilot</p>
          </CardContent>
        </Card>

        {/* Member 3 */}
        <Card className="bg-[#151432] border border-white/10 text-center p-6">
          <Image
            src="/crew3.jpg"
            alt="Crew Member 3"
            width={120}
            height={120}
            className="mx-auto rounded-full mb-4"
          />
          <CardContent>
            <h3 className="text-lg font-bold">Astronaut 3</h3>
            <p className="text-white/70">Engineer</p>
          </CardContent>
        </Card>

      </div>
    </section>
  )
}