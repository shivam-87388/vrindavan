import React from 'react'

const page = () => {
  return (
    <div className="min-h-screen p-4 bg-[#EAF1FD] flex items-center justify-center">
      <form className="w-full max-w-sm flex flex-col items-center bg-white rounded-md p-2.5">
        {/* heading section + paragraph section   */}
        <div className="w-full flex flex-col items-center justify-center gap-0.5">
        <h1 className="w-full text-black text-start text-3xl font-bold font-['Poppins']">Delivery Address</h1>
        <p className="w-full text-black text-start text-base font-normal font-['Inter'] ">Enter your details to get your order delivered</p>
        </div>
        <div className='w-full flex flex-row items-center justify-start gap-1.5'>
        <label htmlFor='fullname' className="flex-1 flex-col w-full text-start">full name
          <input type="name" id='fullname' className="border-2 rounded-md px-0.5 py-1.5 h-8"></input>

          <label htmlFor='fullname' className="flex-1 flex-col w-full text-start">full name
          <input type="name" id='fullname' className="border-2 rounded-md px-0.5 py-1.5 h-8"></input>

        </label>

        </label>
        </div>
        
        
      </form>
      
    </div>
  )
}

export default page
