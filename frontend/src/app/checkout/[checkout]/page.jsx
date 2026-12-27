'use client'
import React, { useEffect, useState } from 'react'
import {IconShieldCheckFilled,IconCircleNumber1Filled,IconMapPinFilled,IconHomeFilled,IconChevronRight,IconCircleNumber2Filled,IconShoppingCartFilled,IconInfoCircle,IconPlus,IconMinus} from '@tabler/icons-react';
import { useParams } from 'next/navigation';
import axios from 'axios';

const page = () => {
  const [productinfo,setProductinfo] = useState({})
  console.log(productinfo.productname)
  console.log(productinfo.productprice)
  const [quantity,setQuantity] = useState(1)
  const handleAdd = ()=>{
    setQuantity(quantity+1)
  }
  const handleLess = ()=>{
    if (quantity>1) {
      setQuantity(quantity-1)
      
    }
  }
  const params = useParams();
   useEffect(()=>{
    const fetchdata = async()=>{
      try {
        const response = await axios.get(`http://localhost:5000/product/${params.checkout}`)
        setProductinfo(response.data.data)
        console.log(response.data.data)
      } catch (error) {
        console.log(error.message)
      }
    }
    fetchdata()
  },[params.checkout])
  return (
    <div className="min-h-screen bg-[#EAF1FD] p-4">
      <div className="flex flex-row items-start justify-between py-2.5">
        <div className="flex flex-col items-start justify-center">
          <h1 className="font-['Poppins'] text-2xl font-bold leading-tight text-black sm:text-3xl md:text-3xl lg:text-4xl">
            Checkout
          </h1>
          <p className="font-['Inter'] text-xs font-normal leading-relaxed text-gray-800 sm:text-sm md:text-sm lg:text-base">
            Complete your order in a few steps.
          </p>
        </div>
        {/* secure checktout badage */}
        <div className="flex flex-row items-center justify-center px-1.5 py-0.5 border-2 border-[#096F28] gap-0.5 rounded-full ">
          <IconShieldCheckFilled color="#096F28" />
          <p className="text-[#096F28] lg:text-base text-sm font-semibold text-nowrap">
            Secure Checkout
          </p>
        </div>
      </div>
      <div className="flex lg:flex-row flex-col items-start justify-between gap-4">
        <div className="w-full lg:min-w-3/5 flex flex-col">
          {/* address section */}
          <div className="flex flex-col w-full px-4 py-3 bg-white rounded-md gap-2.5">
            <div className="w-full flex flex-row justify-between items-center">
              {/* 1+delivery heading */}
              <div className="flex flex-row items-center justify-center gap-x-1.5">
                <IconCircleNumber1Filled color="#FD6608" size={28} />
                <h2 className="font-bold">Delivery Address</h2>
              </div>
              <div className="items-center justify-center">
                <h2 className="text-[#FD6608] font-bold text-center">
                  + Add Address
                </h2>
              </div>
            </div>
            <div className="w-full flex flex-row items-center justify-start gap-2.5 bg-[#E9EDFA] rounded-md py-2.5 px-3.5">
              <div className="w-full flex flex-row items-center gap-2.5">
                <div>
                  <IconMapPinFilled color="#26406F" size={30} />
                </div>
                <div className="w-full flex flex-col items-start justify-start">
                  <h2 className="w-full text-black font-semibold">
                    Add your delivery address
                  </h2>
                  <p className="w-full">
                    Full name,mobile number, house/flat, street, city, state and
                    PIN code.
                  </p>
                </div>
              </div>
            </div>
            <div className="w-full flex flex-row items-center justify-between border-2 border-[#FD6716] bg-[#FDEDE2] py-2.5 px-3.5 rounded-md">
              <div className="w-full flex flex-row items-center justify-start gap-2.5">
                <IconHomeFilled color="#FE640F" size={30} />
                <p className="font-bold text-[#FD6716]">Enter your address</p>
              </div>
              <IconChevronRight color="#FD6716" size={28} />
            </div>
          </div>
          {/* payment section  */}
          <form className="flex flex-col items-center justify-center w-full px-4 py-3 bg-white rounded-md mt-2.5 gap-2.5">
            {/* 2 + payment heading */}
            <div className="flex flex-row items-center justify-start w-full gap-x-1.5">
              <IconCircleNumber2Filled color="#FD6608" size={28} />
              <h2 className="font-bold">Payments</h2>
            </div>
            {/* cash on delivery card */}
            <label
              htmlFor="cod"
              className="w-full flex flex-row items-center justify-start gap-x-0.5 border-2 border-[#E0E6F6] rounded-md py-2.5 px-3.5 "
            >
              <input type="radio" id="cod" name="payment" value="cod"></input>
              <img
                src="/Isometric Cardboard Shipping Box Icon.png"
                className="object-contain w-12 object-center"
              ></img>
              <div className="w-full flex flex-col items-center justify-start">
                <h2 className="w-full text-start font-bold">
                  Cash on Delivery
                </h2>
                <p className="w-full text-start">
                  Pay at the time of delivery.
                </p>
              </div>
            </label>
            {/* cards and up upi cards */}
            <label
              htmlFor="cod"
              className="w-full flex flex-row items-center justify-start gap-x-0.5 border-2 border-[#E0E6F6] rounded-md py-2.5 px-3.5"
            >
              <input type="radio" id="cod" name="payment" value="cod"></input>
              <img
                src="/Minimal Navy Credit Card Icon.png"
                className="object-contain w-12 object-center"
              ></img>
              <div className="w-full flex flex-col items-center justify-start ">
                <h2 className="w-full text-start font-bold">
                  Online Payment (UPI/Card)
                </h2>
                <p className="w-full text-start">
                  Pay secure using UPI,Debit/Credit Card.
                </p>
              </div>
            </label>
            {/* place order button */}
            <button
              type="submit"
              className="lg:w-3/4 w-full flex flex-row gap-x-2.5 items-center justify-center py-2.5 rounded-md bg-[#FD6716] text-white font-bold"
            >
              <IconShoppingCartFilled size={28} />
              Place Order
            </button>
            <div className="w-full flex flex-row items-center justify-center gap-x-1.5">
              <IconInfoCircle />
              <p className="text-start">
                Your order details will be confirmed before placing the order
              </p>
            </div>
          </form>
        </div>

        <div className="min-w-1/3 flex flex-col bg-white py-2.5 px-3.5 rounded-md gap-2.5">
          <div className="w-full flex flex-row justify-start items-center gap-1.5 border-b-2 border-[#E7EEFC] pb-1.5">
            <IconShoppingCartFilled color="#FE6904" size={28} />
            <h2 className="font-bold">Order Summarry</h2>
          </div>
          <div className="w-full flex flex-row items-start justify-start gap-1 border-b-2 border-[#E7EEFC] pb-1.5">
            <div className="w-2/5 h-28 shrink-0 flex items-center justify-center">
             <img src={productinfo.images?.[0]?.url} alt={productinfo.productname} className="w-full h-full object-contain rounded-md"></img>
            </div>
           
            <div className="w-1/2 flex flex-col items-center justify-center px-1.5">
              <h2 className="w-full font-bold">{productinfo.productname}</h2>
              <h3 className="w-full font-bold">Quantity:{quantity}</h3>
              <h3 className="w-full font-bold">₹{productinfo.productprice}</h3>
              <div className="w-full flex flex-row items-center justify-start gap-x-2.5 flex-wrap">
            <h2 className="w-fit text-start">Quantity:</h2>
            {/* quantity button */}
            <div className="flex flex-row items-center justify-center border-2 rounded-md ">
              <button
                onClick={handleLess}
                className="flex items-center justify-center w-8 hover:cursor-pointer"
              >
                <IconMinus />
              </button>
              <p className="w-8 text-center border-l-2 border-r-2">
                {quantity}
              </p>
              <button
                onClick={handleAdd}
                className=" flex items-center justify-center w-8 hover:cursor-pointer"
              >
                <IconPlus />
              </button>
            </div>
          </div>
            </div>
            
            
          </div>
          <div>
            <div className="w-full flex flex-col items-center justify-center gap-0.5">
              <div className="w-full flex-row flex items-center justify-between px-1.5">
                <h3 className="font-bold">Price</h3>
                <h3 className="font-bold">₹ {productinfo.productprice}</h3>
              </div>
               <div className="w-full flex-row flex items-center justify-between px-1.5">
                <h3 className="font-bold">Discount</h3>
                <h3 className="font-bold text-[#0E6E17]">₹ {productinfo.productdiscountamount}</h3>
              </div>
              <div className="flex items-center justify-between w-full bg-[#FEEDDF] rounded-md lg:h-12 h-8 px-1.5">
                <h1 className="font-bold">Total</h1>
                <h2 className="font-bold">₹ {productinfo.finalPrice}</h2>
              </div>
            </div>
          </div>
      
        </div>
      </div>
    </div>
  );
}

export default page
