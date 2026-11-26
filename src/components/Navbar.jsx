import React from 'react'
import {Search, Bell,ChevronDown} from 'lucide-react'

function Navbar() {
  return (
    <div className="h-22 fixed top-0 left-64 right-0 bg-[#0F0B1A]  z-50 flex items-center justify-between px-4">
        <div className="flex items-center gap-3 w-[45%] h-12 rounded-full bg-[#151D3B] px-5 border border-[#252D50]">
            <Search size={20} className="text-white shrink-0" />
            <input type="text" className='flex-1 bg-transparent outline-none text-white placeholder:text-[#A5A9C5] text-sm ' placeholder='Recherche un films ou une serie...'/>
        </div>
        <div className=" relative flex items-center gap-4 ">
            <div className="relative">
                <Bell size={20} className=" text-white shrink-0" />
                <span className='absolute w-2 h-2 bg-red-500 rounded-full top-0 right-0'></span>
            </div>
            <div className="flex items-center gap-2 cursor-pointer">
                <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Profile" className="w-10 h-10 rounded-full object-cover" />
                <p className='text-white'>Afsa</p>
                <ChevronDown size={20} className="text-white shrink-0" />
            </div>
            
        </div>

    </div>
  )
}

export default Navbar