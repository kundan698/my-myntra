'use client'
import React, { useEffect, useState } from 'react'
import { RxCross2 } from "react-icons/rx";
import 'animate.css';

export default function ActivateModal({getActivate,setActivate}) {
   const [getTrue,setTrue]  =useState(false)
   const ShowPopup = function(){
        setTimeout(()=>{
           setTrue(true)
        },5000)
   }
   useEffect(()=>{
      ShowPopup()
   },[getTrue])
  return (
    <div>
       {getTrue==true ? 

       <>
        <div className='h-[350px] w-[370px] animate__animated animate__fadeInRight z-[999999] bg-white shadow-[0px_0px_10px_2px_#ccc] fixed right-[20px] top-[10px] rounded'>
        <div className="crosses absolute right-2 top-2">
          <RxCross2 className='text-[25px] text-[#c5c6cc] cursor-pointer' title='Cancel' onClick={()=>setActivate(!getActivate)} />

        </div>

        <div className='flex gap-3 justify-center items-center'>
          <img src="chrome-extension://edjkecefjhobekadlkdkopkggdefpgfp/images/logo2.svg?utm_source=tab" alt="" className='h-[150px] w-[150px]' />
          <img src="chrome-extension://edjkecefjhobekadlkdkopkggdefpgfp/images/coin2.gif?utm_source=tab" alt="" className='h-[70px] w-[70px]' />
        </div>
        <div className='text-center text-[#535766]'>
          <h5 className='text-[18px]'>Found<span className='font-bold '> 2 Codes</span></h5>
          <h5 className='text-[18px]'><span className='font-bold'>Up to 4%</span>Cash back</h5>
          <p className='text-[12px] text-[#535766] pt-4'>Subject to terms and <span className='underline cursor-pointer font-bold'>exclusion</span></p>
        </div>
        <div className='mt-3'>
          <button className='bg-[#6d6fd5] text-white text-[18px] mb-2 font-bold text-center rounded w-[250px] table mx-auto p-2'>Find Codes</button>
          <h5 className='text-center underline capitalize cursor-pointer text-[#535766] '>No thanks,activate cash back</h5>
        </div>

      </div>
       </>
       
       :

       ''
       }
      
    </div>
  )
}
