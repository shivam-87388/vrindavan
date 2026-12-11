import React from 'react'
import { IconShieldCheckFilled } from '@tabler/icons-react';

const page = () => {
  return (
    <div className="min-h-screen bg-[#CFDFFF] p-4">
        <div className="flex flex-row items-start justify-between py-2.5">
            <div className="flex flex-col items-start justify-center">
            <h1 className="font-['Poppins'] text-2xl font-bold leading-tight text-black sm:text-3xl md:text-3xl lg:text-4xl">Checkout</h1>
        <p className="font-['Inter'] text-xs font-normal leading-relaxed text-gray-800 sm:text-sm md:text-sm lg:text-base">Complete your order in a few steps.</p>
            </div>
            {/* secure checktout badage */}
            <div className="flex flex-row items-center justify-center px-1.5 py-0.5 border-2 border-green-800 gap-0.5 rounded-full ">
                <IconShieldCheckFilled color='#166534'/>
                <p className="text-green-800 lg:text-base text-sm text-nowrap">Secure Checkout</p>


            </div>
        
        </div>
        <div className="flex lg:flex-row flex-col items-center justify-between gap-4">
            <div className="flex flex-col min-w-lg p-2 bg-white rounded-md">
                <div className="flex flex-row justify-between items-center">
                    <div className="flex flex-row items-center justify-start gap-x-1.5">
                    <p2 className="bg-orange-500 p-4 rounded-full text-white">1</p2>
                    <h2 className="font-bold ">Delivery Address</h2>
                    </div>
                    <div className="items-center justify-center">
                        <h2 className="text-orange-500 font-bold">+ Add Address</h2>
                    </div>
                </div>
            
            </div>
        </div>
        
      
    </div>
  )
}

export default page
