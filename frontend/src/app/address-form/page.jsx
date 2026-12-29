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
        <div className="w-full flex md:flex-row flex-col  items-center justify-center lg:gap-4 gap-2 mt-4">
          {/* fullname field */}
        <div className="flex flex-col items-center justify-center gap-y-0.5 w-full">
          <label htmlFor="fullname" className="w-full text-start text-black text-sm font-bold font-['Inter']">Fullname</label>
          <input type="name" id='fullname' className="w-full rounded-md border-2 border-slate-200 px-2.5 py-1.5 text-black text-base font-normal font-['Inter'] focus:border-transparent focus:outline-none focus:ring-2 focus:ring-[#ED6200] h-[42px]"></input>
        </div>
        {/* mobile no field */}
        <div className="flex flex-col items-center justify-center gap-y-0.5 w-full">
          <label htmlFor="mobilenumber" className="w-full text-start text-black text-sm font-bold font-['Inter']">Fullname</label>
          <input type="tel" id="mobilenumber" className="w-full rounded-md border-2 border-slate-200 px-2.5 py-1.5 text-black text-base font-normal font-['Inter'] focus:border-transparent focus:outline-none focus:ring-2 focus:ring-[#ED6200] h-[42px]"></input>
        </div>
        </div>
        
        
      </form>
      
    </div>
  )
}

export default page
