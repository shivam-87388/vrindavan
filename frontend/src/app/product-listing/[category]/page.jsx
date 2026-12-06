import React, { useEffect, useState } from 'react'
import { useParams } from "next/navigation";
import ProductSellingCard from '@/components/Productsellingcard'

const page = () => {
    const [listproduct,setListproduct] = useState([])
    useEffect()
  return (
    <div className="min-h-screen w-full p-4">
          <div className="grid lg:grid-cols-6 grid-cols-2 justify-center items-start lg:gap-4 gap-2">

          </div>
    </div>
  )
}

export default page
