'use client'

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export default function LLogin() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0c0b1e] px-4">
      <div className="bg-[#151432] p-8 rounded-xl shadow-lg w-full max-w-md text-white">
        <h2 className="text-2xl font-bold mb-6 text-center">Welcome back, space traveler!</h2>

        <form className="space-y-4">
          <div>
            <label className="block mb-1">Email</label>
            <Input type="email" placeholder="Enter your email" />
          </div>
          <div>
            <label className="block mb-1">Password</label>
            <Input type="password" placeholder="Enter your password" />
          </div>

          <Button className="w-full bg-purple-600 hover:bg-purple-700">Login</Button>
        </form>

        <p className="text-center text-sm text-white/70 mt-4">
          Don’t have an account?
          <a href="/Register" className="text-purple-400 hover:underline ml-1">Register</a>
        </p>
      </div>
    </div>
  )
}