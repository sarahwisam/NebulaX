'use client';
import { useState } from "react";
 // شكل المجرة والكوكب
import { IoPlanetOutline } from "react-icons/io5";
import Link from "next/link";
import Image from "next/image";
import { GiHamburgerMenu } from "react-icons/gi";

const pages = [
  { name: "Home", href: "/" },
  { name: "Trip", href: "/Trip" },
  { name: "Trip Details", href: "/Details" },
  { name: "Booking", href: "/Booking" },
  { name: "About Us", href: "/team" },
  { name: "Login", href: "/Login" },
];

export default function Navbar() {
  const [activePage, setActivePage] = useState("");

  return (
    <nav className="w-full flex items-center justify-end px-10 py-8 bg-black text-white absolute z-50">
      <div className="absolute left-10 flex items-center gap-2">
       <div className="block lg:hidden text-purple-500 text-3xl" >
        <GiHamburgerMenu  className="w-[22px] h-[22px] text-white "/>
        </div>
        <div className="text-purple-500 text-3xl" >
        
        <Image src="/sarah.jpg" alt="logo" width={50} height={50} className="animate-swing"/>
        </div>
        <span className="text-lg font-bold text-purple-300 ml-2">N e b u l a X </span>
      </div>
 <div className="hidden lg-block w-[24px] h-[24px] ">

            <Image src="/Vector (5).png" alt="menu" width={18.75} height={14.25} />
          </div>
        

      <ul className=" flex gap-20">
        {pages.map((page) => (
          <li key={page.name}>
            <Link
              href={page.href}
              onClick={() => setActivePage(page.name)}
              className="hidden lg:block flex items-center gap-2 text-white hover:text-purple-400 transition-colors duration-200"
            >
              {page.name}
              {activePage === page.name && (
                <div className="text-purple-300 text-lg" >
                    <IoPlanetOutline />
                </div>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}