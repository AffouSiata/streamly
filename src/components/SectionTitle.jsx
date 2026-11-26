import React from 'react'

function SectionTitle({title ,icon}) {
  return (
    <div className="w-full flex justify-between mb-4 p-2">
      <div className="flex gap-2 items-center" >
        {icon}
          <h2 className="text-xl font-bold text-white">{title}</h2>        
      </div>
      <div>
          <a href="#" className="p-3 bg-[#7417E8]  rounded-full text-white hover:bg-[#7417E8] transition-all">Voir Plus</a>
      </div>
    
    </div>
  )
}

export default SectionTitle