// components/footer.tsx

import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Facebook, Instagram, Linkedin, Twitter, Youtube } from "lucide-react";
import Image from "next/image";
export default function Footer() {
  return (
    <footer className="bg-black py-10 px-6 md:px-40 top-[2000px] mt-[100px]">
      <Card className="max-w-7xl mx-auto rounded-2xl shadow-xl border-0 bg-purple-400">
        <CardContent className="py-10 px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-8">
            {/* Logo */}
    <div>
             <p className="font-bold text-purple-800 text-[24px]">NebulaX</p>  
            
              <p className="text-sm text-muted-foreground">Slogan of the company</p>
            </div>
            {/* Info */}
            <div>
              <h4 className="font-semibold mb-3">Info</h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li className="hover:underline hover:text-purple-800">Services</li>
                <li  className="hover:underline hover:text-purple-800">Pricing</li>
                <li className="hover:underline hover:text-purple-800">Community</li>
              </ul>
            </div>

            {/* Resource */}
            <div>
              <h4 className="font-semibold mb-3">Resource</h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li className="hover:underline hover:text-purple-800">Blog</li>
                <li className="hover:underline hover:text-purple-800">Learn more</li>
                <li className="hover:underline hover:text-purple-800">Projects</li>
              </ul>
            </div>

            {/* Social */}
            <div>
              <h4 className="font-semibold mb-3">Social</h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li className="hover:underline hover:text-purple-800" >Facebook</li>
                <li className="hover:underline hover:text-purple-800" >Instagram</li>
                <li className="hover:underline hover:text-purple-800" >LinkedIn</li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="font-semibold mb-3">Company</h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li className="hover:underline hover:text-purple-800" >About Us</li>
                <li className="hover:underline hover:text-purple-800">Contact Us</li>
                <li className="hover:underline hover:text-purple-800">FAQ</li>
              </ul>
            </div>
          </div>

          {/* Separator */}
          <Separator className="my-6" />

          {/* Social Icons */}
          <div className="flex justify-center gap-4 mb-4">
            <Button variant="outline" size="icon" className="rounded-full">
              <Facebook className="h-5 w-5" />
            </Button>
            <Button variant="outline" size="icon" className="rounded-full">
              <Instagram className="h-5 w-5" />
            </Button>
            <Button variant="outline" size="icon" className="rounded-full">
              <Linkedin className="h-5 w-5" />
            </Button>
            <Button variant="outline" size="icon" className="rounded-full">
              <Youtube className="h-5 w-5" />
            </Button>
            <Button variant="outline" size="icon" className="rounded-full">
              <Twitter className="h-5 w-5" />
            </Button>
          </div>

          {/* CopyRight */}
          <p className="text-center text-xs text-muted-foreground mb-2">
            © Copyright. All rights reserved
          </p>

          {/* Made with love */}
          <p className="text-center text-xs text-muted-foreground">
            Made with ❤️ by <span className="font-semibold">Sarah Wissam</span>
          </p>
        </CardContent>
      </Card>
    </footer>
  );
}