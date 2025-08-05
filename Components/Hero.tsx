'use client';

import { Button } from "@/components/ui/button";
import React from "react";
import Navbar from "./Navbar";
import Image from "next/image";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
export default function Hero() {
  return (
    <section className=" relative w-full h-[900px] overflow-hidden bg-black text-white flex items-center justify-center px-4 ">
     
      {/* خلفية نجوم */}
      <div className="absolute inset-0 z-0 bg-[url('/stars-bg.gif')] bg-cover bg-center opacity-40 animate-pulse" />

      {/* فيديو يدور */}
      <div className=" hidden lg:block absolute w-full h-[400px] md:w-[900px] md:h-[1000px] overflow-hidden animate-spin-slow ml-[900px]  -mt-[200px]">
        <video
          src="/rotate.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="w-[700px] h-[1000px] cover-object "
        />
    
      </div>
     
      {/* النصوص والأزرار */}
      <div className="hidden lg:block relative z-20 max-w-xl  -ml-[850px] ">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 text-purple-800">
          Embark on a Journey Beyond the Stars
        </h1>
        <p className="text-lg md:text-xl mb-6 text-purple-300">
          Explore the unknown, discover distant galaxies, and start your mission into the cosmos.
        </p>
        <div className="flex justify-center gap-4 -ml-[270px]">
          <Link href="/Trip">
          <Button  variant="outline" className="text-lg px-6 py-3 text-black">Start Mission</Button>
          </Link>
          <Link href="/Details">
          <Button variant="outline" className="text-lg px-6 py-3 text-black">Learn More</Button>
          </Link>
        </div>

       <Image src="/sarah1.jpg" width={30} height={30} alt="sa" className="-mt-[400px] absolute z-60"/>
        <Image src="/sarah2.jpg" width={50} height={50} alt="sa" className="-mt-[500px] ml-[850px] absolute z-60"/>
          <Image src="/sarah3.jpg" width={70} height={70} alt="sa" className="-mt-[400px] ml-[1350px] absolute z-60"/>
          <Image src="/sarah4.jpg" width={35} height={35} alt="sa" className="-mt-[200px] ml-[300px] absolute z-60"/>
         <Image src="/sarah8.jpg" width={90} height={90} alt="sa" className="-mt-[520px] ml-[150px] absolute z-60"/>
          <Image src="/sarah5.jpg" width={50} height={50} alt="sa" className="-mt-[400px] ml-[500px] absolute z-60"/>
      </div>

    {/* 📱 نسخة الموبايل فقط */}
<div className="block md:hidden text-center space-y-6 relative z-10">
  <Separator className="my-6" />

  <h1 className="text-3xl font-bold text-purple-400">
    Embark on a Journey Beyond the Stars
  </h1>

  <p className="text-base text-purple-200">
    Explore the unknown, discover distant galaxies, and start your mission into the cosmos.
  </p>

  {/* الأزرار */}
  <div className="flex justify-center gap-4">
    <Button variant="outline" className="text-base px-4 py-2 text-black">Start</Button>
    <Button variant="outline" className="text-base px-4 py-2 text-black">Learn More</Button>
  </div>

  {/* ✅ الصورة تحت الأزرار */}
  <div className="flex justify-center">
    <video
      src="/rotate.Mp4"  
      width={300}
      height={300}
    muted
    playsInline
    autoPlay
      className="rounded-lg shadow-lg -ml-[30px]"
    />
  </div>
</div>

    </section>
  );
}