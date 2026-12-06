import React, { useEffect, useState } from 'react'
import { useParams } from "next/navigation";
import ProductSellingCard from '@/components/Productsellingcard'
import axios from 'axios';


const page = () => {
    const params = useParams();
    const [listproduct,setListproduct] = useState([]);
    useEffect(()=>{
    const fetchproduct =  async()=>{
        try {
            const response = await axios.get(`http://localhost:5000/product/category/${params.category}`)
            setListproduct(response.data.data)
            console.log(response.data.data)
        } catch (error) {
            console.log(error.message)
            
        }
    }
    fetchproduct()
    },[])
  return (
    <div className="min-h-screen w-full p-4">
          <div className="grid lg:grid-cols-6 grid-cols-2 justify-center items-start lg:gap-4 gap-2">
          {listproduct.map((element)=>{
             <ProductSellingCard key={element._id} product={element}/>

          })}
          </div>
    </div>
  )
}

export default page
