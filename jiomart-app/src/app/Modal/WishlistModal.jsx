'use client'
import React, { useContext, useEffect, useState } from 'react'
import { RxCross1 } from "react-icons/rx";
import { MyntraApp } from '../Context';

export default function WishlistModal({getWish,setWish}) {
   const {getWishlist,setWishlist} = useContext(MyntraApp)
  return (
    <div>
        <div className='bg-[rgba(0,0,0,0.5)] h-full w-full z-[999] fixed' onClick={()=>setWish(!getWish)}>

        </div>

        <>
        {getWishlist.map((items,index)=>{
           return(
            <> 
             <WishlistData getWish={getWish} setWish={setWish} items={items} key={index}/>
            
            </>
           )
        })}
         
        </>
         
    </div>
  )
}

const WishlistData = ({getWish,setWish,items})=>{
    const {getWishlist,setWishlist,Cart,setCart} = useContext(MyntraApp)

    const checkProduct = Cart.filter((ele)=>ele.id==items.id)
    const [getQuantity,setQuantity] = useState(checkProduct.length==0 ? 1 : checkProduct[0].QTY)
    let Added_WishListData = function(){
        if(checkProduct.length==0){
          let obj ={
               QTY:getQuantity,
              ProductName:items.ProductName,
              ProductDescription:items.ProductDescription,
              ProductImage:items.ProductImage,
              ProductDiscount:items.ProductDiscount,
              ProductPrice:items.ProductPrice,
              ProductMRP:items.ProductMRP,
              ProductRatting:items.ProductRatting,
              ProductSize:items.ProductSize,
              ProductColor:items.ProductColor,
              id:items.id
          }
         if(window.confirm('Are sure wants to add this product')){
              setCart([...Cart,obj])

         }

        }
    }
    useEffect(()=>{
        if(checkProduct.length==1){
          if(getQuantity>=1){
             let filterData = Cart.filter((value)=>{
                 if(value.id==items.id){
                    value['QTY'] = getQuantity
                 }
                 return value
             })
             setCart(filterData)
          }
          else{
            let checkFilterData = Cart.filter((ele)=>ele.id!==items.id)
            setCart(checkFilterData)

          }
        }
    },[getQuantity])

     return(
      <>
       
           
             
                <div className='bg-white top-[35%] left-[40%]  w-[450px] shadow-lg rounded fixed z-[9999]'>
             <RxCross1 title='Cancel' className='text-center cursor-pointer  absolute top-3 right-3' onClick={()=>setWish(!getWish)}/>
           <div className='border-b-1 border-solid border-[#ccc]'>
             <div className='p-4 flex items-center gap-4'>
               <div className='bg-white p-1 shadow rounded'>
                 <img src={items.ProductImage} alt="" className='h-[100px] w-[100px] '/>
               </div>
               <div>
                  <p className=' frenc'>{items.ProductName}</p>
                   <div>
                  
                  <p className='text-[14px] text-[#000]  font-bold'>Rs.{items.ProductPrice} <span className='text-[12px] font-[400] text-[#afaeae] px-2 line-through'>Rs.{items.ProductMRP}</span> <span className='uppercase text-[#ff9964] font-[400] text-[12px]'>({items.ProductDiscount}% OFF)</span></p>

               </div>
               </div>
            </div>
           </div>
            <div className='p-4'> 
               {checkProduct.length==0 ?  

               <>

               <button  type='button' onClick={Added_WishListData} className='bg-[#e00d65] w-[400px] cursor-pointer mt-4  rounded table mx-auto text-center text-white p-2'>Done</button>
               
               </>

               :

               <>
                <input className='border p-2 w-[100px]' type="number" max={5} value={getQuantity} min={getQuantity} onChange={(event)=>setQuantity(event.target.value)}/>
               
               </>
               }
                
            </div>
         </div>
            
           
       
       
      </>
     )
}
