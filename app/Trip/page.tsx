import Filter from "Components/Filter";
import Navbar from "Components/Navbar";
import Triplist from "Components/Triplist";
import Footer from "Components/Footer";



export default function Home() {
  return (
      
    <main className="w-full min-h-screen bg-black overflow-x-hidden ">
  <Navbar/>
   <Triplist/>
   <Footer/>

    </main>
  )};