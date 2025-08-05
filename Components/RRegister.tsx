'use client'

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export default function RRegister() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0c0b1e] px-4">
      <div className="bg-[#151432] p-8 rounded-xl shadow-lg w-full max-w-md text-white">
        <h2 className="text-2xl font-bold mb-6 text-center">Join the Space Mission! 🪐</h2>

        <form className="space-y-4">
          <div>
            <label className="block mb-1">Full Name</label>
            <Input type="text" placeholder="Enter your full name" />
          </div>

          <div>
            <label className="block mb-1">Email</label>
            <Input type="email" placeholder="Enter your email" />
          </div>

          <div>
            <label className="block mb-1">Password</label>
            <Input type="password" placeholder="Create a password" />
          </div>

          <div>
            <label className="block mb-1">Confirm Password</label>
            <Input type="password" placeholder="Confirm your password" />
          </div>

          <Button className="w-full bg-purple-600 hover:bg-purple-700">Create Account</Button>
        </form>

        <p className="text-center text-sm text-white/70 mt-4">
          Already have an account?
          <a href="/Login" className="text-purple-400 hover:underline ml-1">Login</a>
        </p>
      </div>
    </div>
  )
}