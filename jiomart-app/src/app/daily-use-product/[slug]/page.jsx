'use client'
import React, { useContext, useEffect, useState } from 'react'
import { IoMdStar } from "react-icons/io";
import { GoHeartFill } from "react-icons/go";
import { CiHeart } from "react-icons/ci";
import { useParams } from 'next/navigation';
import axios from 'axios';
import DailyUseProductSlider from '@/app/CarouselFolder/DailyUseProductSlider';
import { MyntraApp } from '@/app/Context';
import swal from 'sweetalert';




export default function page() {
   const {getWishlist,setWishlist} = useContext(MyntraApp)
   const [getUseData,setUseData] = useState([])
   const [getPath,setPath] = useState(``)
   const Params = useParams()
   const slug = Params.slug
   useEffect(()=>{
       axios.get(`http://localhost:7777/website/daily-use-product/find-daily-use-product/${slug}`)
       .then((ress)=>{
          return ress.data
       })
       .then((finalRess)=>{
          if(finalRess.status==1){
             setUseData(finalRess.ProductData)
             setPath(finalRess.path)
          }
       })
   },[slug])
   return (
      <div>
         <div className='max-w-[1320px] mx-auto grid grid-cols-[20%_auto] gap-6 mt-[4%]'>
            <div className='border-1 border-solid border-[#ccc] rounded p-2'>

            </div>
            <div className='grid grid-cols-4 gap-3'>
              {getUseData.length>=1 ? 
               
               getUseData.map((items,index)=>{
                   return(
                      <>
                       <DailyUseData key={index} items={items} path={getPath}/>
                      </>
                   )
               })
              :

              <>

              <div className='fixed top-[56%] left-[50%] shadow-[0px_0px_10px_2px_#ccc] rounded-full bg-white p-1 h-[40px] w-[40px]'>

                        <div
                           className="inline-block h-6 w-6 animate-spin rounded-full border-2 border-solid border-[#f37676] border-r-transparent align-[-0.125em] mt-1 mx-1   motion-reduce:animate-[spin_0.1s_linear_infinite]"
                           role="status">
                           <span
                              className="!absolute !-m-px !h-px !w-px !overflow-hidden !whitespace-nowrap  !border-0 !p-0 ![clip:rect(0,0,0,0)]"
                           >Loading...</span>
                        </div>

                     </div>
              
              </>
              }
            </div>
         </div>
      </div>
   )
}

const DailyUseData = ({items,path})=>{
    const {getWishlist,setWishlist} = useContext(MyntraApp)
    const checkWishlistData = getWishlist.filter((e)=>e.id==items._id)
    const [getQuantity,setQuantity] = useState(checkWishlistData.length==0 ? 1 : checkWishlistData[0].QTY)
    let WishListData = ()=>{
       if(checkWishlistData.length==0){
         let obj ={
              QTY:getQuantity,
              ProductName:items.ProductName,
              ProductDescription:items.ProductDescription,
              ProductImage:path+items.ProductImage,
              ProductDiscount:items.ProductDiscount,
              ProductPrice:items.ProductPrice,
              ProductMRP:items.ProductMRP,
              ProductRatting:items.ProductRatting,
              ProductSize:items.ProductSize,
              ProductColor:items.ProductColor,
              id:items._id

          }
          setWishlist([...getWishlist,obj])
          swal("Good Job..", `Wishlisted data Added successfully`, "success");
       }
    }

    useEffect(()=>{
        if(checkWishlistData.length==1){
           if(getQuantity==1){
              let filteredData = getWishlist.filter((value)=>{
                 if(value.id==items._id){
                   value['QTY'] = getQuantity
                 }
                 return value
              })
              setWishlist(filteredData)
           }
           else{
             let MapFilter = getWishlist.filter((i)=>i.id!==items._id)
             setWishlist(MapFilter)
           }
        }
    },[getQuantity])
     return(
       <>
         <div className='bg-white block h-[420px]  relative rounded  dailys'>
                  <div className='absolute h-[420px] w-[250px] bg-white daily'>
                     <div>
                        <DailyUseProductSlider items={items}/>
                     </div>

                     {checkWishlistData.length==0 ? 
                     
                     <div onClick={WishListData} className='flex cursor-pointer border-1 border-solid border-[#ccc] justify-center  p-1 items-center m-3'>
                        <CiHeart className='mx-3 text-[20px]  font-bold' />
                        <h5 className='uppercase text-[12px] font-bold wis'>Wishlist</h5>
                     </div>

                     :

                     <>
                     <div className='flex cursor-pointer bg-[#4d4b4b] border-1 border-solid border-[#ccc] justify-center  p-1 items-center m-3'>
                        <GoHeartFill className='mx-3 text-[20px] text-red-800  font-bold' />
                        <h5 className='uppercase text-[12px] font-bold wis'>Wishlist</h5>
                     </div>
                     
                     </>
                     
                  }

                     
                     <div>
                  <p className=' text-[14px] m-3 siz'>Sizes: xl</p>
                  <p className='text-[12px] text-[#000] px-3 font-bold'>Rs.2345 <span className='text-[12px] font-[400] text-[#afaeae] px-2 line-through'>Rs.789</span> <span className='uppercase text-[#ff9964] font-[400] text-[12px]'>(59% OFF)</span></p>

               </div>
                  </div>
                  <div className=''>
                     <img src={path+items.ProductImage} alt="" className='w-[300px] h-[300px]' />
                      <div className="rates1 flex items-center gap-1 mx-1">
                                       <p className='text-[12px] font-bold  mx-1'>{items.ProductSize}</p>
                                       <IoMdStar className='text-[#14958f]' />
                                       <p>|</p>
                                       <p className='text-[12px] font-bold '>{items.ProductRatting}</p>
                     
                                    </div>
                     <div className='mx-2 p-2'>
                        <div className='absolute ads1'>
                           <p className='text-center text-[10px] pt-[1px]'>AD</p>
                        </div>
                        <h5 className=''>TRESsem</h5>
                        <p className='text-[12px] text-[#383737]'>Anti-Hair Fall Bhringaraja Shampoo 1L with Bhringaraja Shampoo 80ml Free
                        </p>
                        <p className='text-[12px] text-[#000]  font-bold'>Rs.445<span className='text-[12px] font-[400] text-[#afaeae] px-2 line-through'>Rs.566</span> <span className='uppercase text-[#ff9964] font-[400] text-[12px]'>(40% OFF)</span></p>
                     </div>
                  </div>

               </div>
       </>
     )
}
