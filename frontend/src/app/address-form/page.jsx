'use client'
import React, { useEffect, useState } from 'react'
import axios from 'axios'

const page = () => {
const [pincode, setPincode] = useState("")
const [postdetail, setPostdetail] = useState()
const handleChange = (e)=>{
  setPincode(e.target.value)
  if (pincode.length===6) {  
  }
}
const fetchpincode = async(pincode)=>{
try {
const response = await axios.get(`https://api.postalpincode.in/pincode/${pincode}`)
setPostdetail(response.data)
} catch (error) {
console.log(error.message)

}
}

  return (
    <div className="min-h-screen p-4 bg-[#EAF1FD] flex items-center justify-center">
      <form className="w-full max-w-md flex flex-col items-center justify-center bg-white rounded-md shadow-md py-3 px-4">
        {/* heading section + paragraph section   */}
        <div className="w-full flex flex-col items-center justify-center gap-0.5">
        <h1 className="w-full text-black text-start text-3xl font-bold font-['Poppins']">Delivery Address</h1>
        <p className="w-full text-black text-start text-base font-normal font-['Inter'] ">Enter your details to get your order delivered</p>
        </div>

        <div className="flex flex-col items-center justify-center mt-4 gap-2 w-full mb-4">
         {/* full name + mobile no field */}
        <div className="w-full flex md:flex-row flex-col  items-center justify-center lg:gap-4 gap-2">
          {/* fullname field */}
        <div className="flex flex-col items-center justify-center gap-y-0.5 w-full">
          <label htmlFor="fullname" className="w-full text-start text-black text-sm font-bold font-['Inter']">Full Name</label>
          <input type="name" id='fullname' placeholder="Enter full name" className="w-full rounded-md border-2 border-slate-200 px-2.5 py-1.5 text-black text-base font-normal font-['Inter'] focus:border-transparent focus:outline-none focus:ring-2 focus:ring-[#ED6200] h-[42px]"></input>
        </div>
        {/* mobile no field */}
        <div className="flex flex-col items-center justify-center gap-y-0.5 w-full">
          <label htmlFor="mobilenumber" className="w-full text-start text-black text-sm font-bold font-['Inter']">Mobile Number</label>
          <input type="tel" id="mobilenumber" placeholder="Enter full name" className="w-full rounded-md border-2 border-slate-200 px-2.5 py-1.5 text-black text-base font-normal font-['Inter'] focus:border-transparent focus:outline-none focus:ring-2 focus:ring-[#ED6200] h-[42px]"></input>
        </div>
        </div>
        {/* pincode + city field */}
        <div className="w-full flex md:flex-row flex-col  items-center justify-center lg:gap-4 gap-2">
          {/* pincode field */}
        <div className="flex flex-col items-center justify-center gap-y-0.5 w-full">
          <label htmlFor="postcode" className="w-full text-start text-black text-sm font-bold font-['Inter']">PIN Code</label>
          <input onChange={handleChange} type="text" id="postcode" name="postcode" value={pincode} inputMode="numeric" pattern="[0-9]{6}" maxLength={6} autoComplete="postal-code" placeholder="e.g. 226001" className="w-full rounded-md border-2 border-slate-200 px-2.5 py-1.5 text-black text-base font-normal font-['Inter'] focus:border-transparent focus:outline-none focus:ring-2 focus:ring-[#ED6200] h-[42px]"></input>
        </div>
        {/* city field */}
        <div className="flex flex-col items-center justify-center gap-y-0.5 w-full">
          <label htmlFor="city" className="w-full text-start text-black text-sm font-bold font-['Inter']">City</label>
          <input type="text" id="city" name="city" autoComplete="address-level2" placeholder="Enter city" className="w-full rounded-md border-2 border-slate-200 px-2.5 py-1.5 text-black text-base font-normal font-['Inter'] focus:border-transparent focus:outline-none focus:ring-2 focus:ring-[#ED6200] h-[42px]"></input>
        </div>
        </div>
        {/* state + land mark */}
        <div className="w-full flex md:flex-row flex-col  items-center justify-center lg:gap-4 gap-2">
          {/* state field */}
        <div className="flex flex-col items-center justify-center gap-y-0.5 w-full">
          <label htmlFor="state" className="w-full text-start text-black text-sm font-bold font-['Inter']">State</label>
          <input onChange={handleChange} type="text" id="state" name="postcode" value={pincode} inputMode="numeric" pattern="[0-9]{6}" maxLength={6} autoComplete="postal-code" placeholder="Enter state" className="w-full rounded-md border-2 border-slate-200 px-2.5 py-1.5 text-black text-base font-normal font-['Inter'] focus:border-transparent focus:outline-none focus:ring-2 focus:ring-[#ED6200] h-[42px]"></input>
        </div>
        {/* landmark field */}
        <div className="flex flex-col items-center justify-center gap-y-0.5 w-full">
          <label htmlFor="landmark" className="w-full text-start text-black text-sm font-bold font-['Inter']">Landmark (Optional)</label>
          <input type="text" id="landmark" name="landmark" placeholder="Nearby landmark" className="w-full rounded-md border-2 border-slate-200 px-2.5 py-1.5 text-black text-base font-normal font-['Inter'] focus:border-transparent focus:outline-none focus:ring-2 focus:ring-[#ED6200] h-[42px]"></input>
        </div>
        </div>
{/* House No. / Building Name field */}
        <div className="flex flex-col items-center justify-center gap-y-0.5 w-full">
          <lable htmlFor="address" className="w-full text-start text-black text-sm font-bold font-['Inter']">House No. / Building Name</lable>
          <input type="text" id="address" placeholder="Enter house or building details" className="w-full rounded-md border-2 border-slate-200 px-2.5 py-1.5 text-black text-base font-normal font-['Inter'] focus:border-transparent focus:outline-none focus:ring-2 focus:ring-[#ED6200] h-[42px]"></input>
        </div>
        {/* Area / Street / Locality field */}
        <div className="flex flex-col items-center justify-center gap-y-0.5 w-full">
          <lable htmlFor="locality" className="w-full text-start text-black text-sm font-bold font-['Inter']">Area / Street / Locality</lable>
          <input type="text" id="locality" placeholder="Enter area, street or locality" className="w-full rounded-md border-2 border-slate-200 px-2.5 py-1.5 text-black text-base font-normal font-['Inter'] focus:border-transparent focus:outline-none focus:ring-2 focus:ring-[#ED6200] h-[42px]"></input>
        </div>
        <div className="w-full flex md:flex-row flex-col  items-center justify-center lg:gap-4 gap-2">
          <h2 className="w-full text-start text-black text-sm font-bold font-['Inter']">Address Type</h2>
        </div>
        </div>
        {/* button */}
        <button type='submit' className="w-full bg-[#FD6716] rounded-md py-2.5 text-white font-bold">Save Address & Continue</button>
        
        
        
      </form>
      
    </div>
  )
}

export default page
