'use client'
import React, { useEffect, useState } from 'react'
import { useParams } from "next/navigation";
import ProductSellingCard from '@/components/Productsellingcard'
import axios from 'axios';


const page = () => {
    const params = useParams();
    const categoryName = decodeURIComponent(params.category).replaceAll(" ","-");
    console.log(categoryName)
    const [listproduct,setListproduct] = useState([]);
    console.log(listproduct)
    useEffect(()=>{
    const fetchproduct =  async()=>{
        try {
            const response = await axios.get(`http://localhost:5000/product/category/${categoryName}`)
            setListproduct(response.data.data)
        } catch (error) {
            console.log(error.message)
            
        }
    }
    fetchproduct()
    },[params.category])
  return (
    <div className="min-h-screen w-full p-4">
          <div className="grid lg:grid-cols-6 grid-cols-2 justify-center items-start lg:gap-4 gap-2">
          {listproduct.map((element)=>{
             return(<ProductSellingCard key={element._id} product={element}/>)

          })}
          </div>
    </div>
  )
}

export default page
