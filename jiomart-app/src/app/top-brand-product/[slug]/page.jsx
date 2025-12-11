'use client'
import TopBrandCarousel from '@/app/CarouselFolder/TopBrand-Product';
import React, { useContext, useEffect, useState } from 'react'
import { IoMdStar } from "react-icons/io";

import { CiHeart } from "react-icons/ci";
import { useParams } from 'next/navigation';
import axios from 'axios';
import { MyntraApp } from '@/app/Context';
import { GoHeartFill } from "react-icons/go";
import { ToastContainer, toast } from 'react-toastify';
import swal from 'sweetalert';



export default function page() {
   const {getWishlist,setWishlist} = useContext(MyntraApp)
   const [getSlug,setSlug] = useState([])
   const [path,setPath] = useState(``)
   const params = useParams()
   const slug = params.slug
   useEffect(()=>{
      axios.get(`http://localhost:7777/website/top-brand-category/find-top-brand-product/${slug}`)
         .then((ress)=>{
            return ress.data
         })
         .then((finalRess)=>{
            if(finalRess.status==1) {
               setSlug(finalRess.ProductData)
               setPath(finalRess.path)
            }
         })
   }, [slug])
   return (
      <div>
         <div className='max-w-[1320px] mx-auto grid grid-cols-[20%_auto] gap-8 mt-[5%]'>
            <div className='border-1 border-solid border-[#ccc] rounded p-2 h-[100px]'>

            </div>
            <div className='grid grid-cols-4 '>

               {getSlug.length>= 1 ?

                  getSlug.map((items,index) => {
                     return (

                        <TopBrandProduct key={index} items = {items} path={path}/>

                     )
                  })

                  :

                  <>
                     <div className='fixed top-[56%] left-[50%] shadow-[0px_0px_10px_2px_#ccc] rounded-full bg-white p-1 h-[40px] w-[40px]'>

                        <div
                           className="inline-block h-6 w-6 animate-spin rounded-full border-2 border-solid border-[#e5146b] border-r-transparent align-[-0.125em] mt-1 mx-1   motion-reduce:animate-[spin_0.1s_linear_infinite]"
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

const TopBrandProduct = ({items,path}) => {
   const {getWishlist,setWishlist} = useContext(MyntraApp)
   const checkProduct = getWishlist.filter((ele)=>ele.id==items._id)
   const [getQuantity,setQuantity] = useState(checkProduct.length==0 ? 1 : checkProduct[0].QTY)

   const WishlistData = ()=>{
        if(checkProduct.length==0){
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
          console.log('my wishlist data', getWishlist)
          swal("Yeah..?", `Wishlisted data Added successfully`, "success");
        }
   }
   useEffect(()=>{
       if(checkProduct.length==1){
          if(getQuantity==1){
             let filterData = getWishlist.filter((value)=>{
                if(value.id==items._id){
                   value['QTY'] = getQuantity
                }
                return value
             })
             setWishlist(filterData)
          }
          else{
             let filterProduct = getWishlist.filter((i)=>i.id!==items._id)
             setWishlist(filterProduct)
          }
       }
   },[getQuantity])
   return (
      <>
         <div className='bg-white relative product'>
            <div className='absolute h-[140px] z-[999] bg-[#fff] w-[220px] bottom-0 shadow-lg uniques'>
                {checkProduct.length==0 ? 

                <>
                 <div onClick={WishlistData} className='flex cursor-pointer border-1 border-solid border-[#ccc] justify-center  p-1 items-center m-3'>
                  <CiHeart className='mx-3 text-[20px]  font-bold' />
                  <h5 className='uppercase text-[12px] font-bold wis'>Wishlist</h5>
               </div>
                </>
                
                :
                
                <>
                 
                 <div className='flex border-1 cursor-pointer bg-[#5a5555cc] border-solid border-[#ccc] justify-center  p-1 items-center m-3'>
                 
                  <GoHeartFill className='mx-3 text-[20px] text-red-800  font-bold' />
 
                  <h5 className='uppercase text-[12px] font-bold wis1 text-white'>Wishlisted</h5>
                 </div>
              
                
                </>

                }
               
               <div>
                  <p className=' text-[14px] m-3 siz'>Sizes: {items.ProductSize}</p>
                  <p className='text-[12px] text-[#000] px-3 font-bold'>Rs.{items.ProductPrice} <span className='text-[12px] font-[400] text-[#afaeae] px-2 line-through'>Rs.{items.ProductMRP}</span> <span className='uppercase text-[#ff9964] font-[400] text-[12px]'>({items.ProductDiscount}% OFF)</span></p>

               </div>
            </div>
            <div className="galleries">
               <TopBrandCarousel items={items}/>
            </div>
            <div>
               <img src={path+items.ProductImage} alt="" className='h-[300px] w-[220px]' />
               <div className="ad absolute bg-[#a9abb3] text-white text-[10px] uppercase right-[45px] top-[10px] p-1 rounded">Ad</div>
               <div className="rates flex items-center gap-1 mx-1">
                  <p className='text-[12px] font-bold  mx-1'>{items.ProductQuantity}</p>
                  <IoMdStar className='text-[#14958f]' />
                  <p>|</p>
                  <p className='text-[12px] font-bold '>{items.ProductRatting}</p>

               </div>
            </div>
            <div className=''>
               <h5 className='font-bold mx-2 mt-2'>{items.ProductName}</h5>
               <p className='text-[12px] text-start w-[230px] text-[#666565] px-2'>{items.ProductDescription}</p>
               <p className='text-[12px] text-[#000] px-2 font-bold'>Rs.{items.ProductPrice} <span className='text-[12px] font-[400] text-[#afaeae] px-2 line-through'>Rs.{items.ProductMRP}</span> <span className='uppercase text-[#ff9964] font-[400] text-[12px]'>({items.ProductDiscount}% OFF)</span></p>
               <p className='text-[12px] text-[#ee6a23] font-bold px-2'>{items.ProductStock}</p>

            </div>
         </div>
      </>
   )
}
