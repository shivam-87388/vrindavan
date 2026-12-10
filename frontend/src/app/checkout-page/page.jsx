import React from 'react'

const page = () => {
  return (
    <div className="min-h-screen bg-[#CFDFFF] p-4">
        <div className="flex flex-row items-start justify-between py-2.5">
            <div className="flex flex-col items-start justify-center">
            <h1 className="font-['Poppins'] text-2xl font-bold leading-tight text-black sm:text-3xl md:text-3xl lg:text-4xl">Checkout</h1>
        <p className="font-['Inter'] text-xs font-normal leading-relaxed text-gray-800 sm:text-sm md:text-sm lg:text-base">Complete your order in a few steps.</p>
            </div>
            <div className="felx items-start justify-center px-1.5 border-2 border-green-800 rounded-full">
                
                <p className="text-green-800">Secure Checkout</p>


            </div>
        
        </div>
        
      
    </div>
  )
}

export default page
