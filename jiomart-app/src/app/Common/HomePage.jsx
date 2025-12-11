'use client'
import React, { useEffect, useState } from 'react'
import HomeSlider from '../CarouselFolder/HomeSlider'
import 'animate.css';
import { RiArrowLeftSFill } from "react-icons/ri";
import FlatModal from '../Modal/FlatModal';
import { GoBell } from "react-icons/go";
import BellIcon from '../Modal/BellIcon';
import DailyUseData from '../CarouselFolder/DailyUsageSlider';



export default function HomePage() {

  const [getFlat,setFlat] = useState(false)
  useEffect(()=>{
     window.onscroll = (()=>{
        let scrollHeight = scrollY
        if(scrollHeight>=200){
            setFlat(true)
        }
        else{
           setFlat(false)
        }
     })
  },[getFlat])

   const [getModal,setModal] = useState(false)
   const [getBell,setBell]  =useState(false)

  return (
    <div>
          {getBell ? <BellIcon/> : ''}
         {getModal ?  <FlatModal getModal = {getModal} setModal={setModal}/> : ''}

        <div className='relative'>
           <div onClick={()=>setBell(!getBell)} className='bg-[#1d85fc] h-[40px] w-[40px] z-[99999] rounded-full fixed top-[72%] right-[2%]'>
            <GoBell  className='text-white text-center text-[25px] mx-2 mt-2'/>

         </div>
          <div className='fixed h-[19px] news1 rounded w-[40px] z-[9999999] bg-[#f5ab0c] right-[1px] top-[70%]'>
             <h5 className='text-[14px] text-white text-center'>NEW</h5>
          </div>
        </div>
         {getFlat==true ? 

         <div onClick={()=>setModal(!getModal)} className='fixed cursor-pointer text-center bg-[#535766]  w-[50px] p-2 h-[300px] right-0 top-[20%]  z-[99999] animate__animated animate__fadeInRight'>
          
             <RiArrowLeftSFill  className='text-white text-[50px] mx-[-10px]   font-bold'/>

           <h5 className='upto text-center '>upto Rs.300 off</h5>
           
        </div>

         :

         ''
         }
        
        <div className='max-w-[1170px] mx-auto mt-5'>
           <img src="https://assets.myntassets.com/f_webp,w_980,c_limit,fl_progressive,dpr_2.0/assets/images/2025/6/17/7d7fbae9-ad68-441c-8a3c-470b21f583291750181533905-coupon.png" alt="" />
        </div>
         <div className='max-w-[1240px] mt-2 mx-auto grid grid-cols-2'>
           <div>
            <img src="https://assets.myntassets.com/f_webp,w_490,c_limit,fl_progressive,dpr_2.0/assets/images/2025/6/15/0e770e91-b55f-4acc-a92d-243a1575f86f1749989022324-Desktop_Home_Slice-1.png" alt="" className='w-full'/>
           </div>
           <div>
            <img src="https://assets.myntassets.com/f_webp,w_490,c_limit,fl_progressive,dpr_2.0/assets/images/2025/6/15/0838a252-7892-40d4-8f07-bb82f726f46b1749989022345-Desktop_Home_Slice-2.png" alt="" className='w-full'/>
           </div>
           
         </div>
         <div className='bg-[#f3ef1f]  max-w-[1240px] mx-auto '>
             <div className='grid grid-cols-3'>
              <div>
               <img src="https://assets.myntassets.com/w_326,c_limit,fl_progressive,dpr_2.0/assets/images/2025/MAY/30/vdNZghck_1e68dffeb70b426b8b90e652fdd0824d.jpg" alt="" className='w-full'/>
             </div>
             <div>
              <img src="https://assets.myntassets.com/f_webp,w_326,c_limit,fl_progressive,dpr_2.0/assets/images/2025/MAY/30/EqK14Cm0_2ebde12b6a694a47bc9593a45425855c.jpg" alt="" className='w-full'/>
             </div>
             <div>
               <img src="https://assets.myntassets.com/f_webp,w_326,c_limit,fl_progressive,dpr_2.0/assets/images/2025/MAY/30/gMR1apKx_772311bb130c46fab1c1f308d9c69d84.jpg" alt="" className='w-full'/>
             </div>
             </div>
             <div>
              <img src="https://assets.myntassets.com/f_webp,w_980,c_limit,fl_progressive,dpr_2.0/assets/images/2025/MAY/30/uAIrzIlU_33d2fde3c023495c9042084ad9c42f09.gif" alt="" className='w-full'/>
             </div>
             
         </div>
         <div className='max-w-[1240px] mx-auto'>
           <img src="https://assets.myntassets.com/f_webp,w_980,c_limit,fl_progressive,dpr_2.0/assets/images/2025/5/30/e1e09b6e-df00-4e8b-87c9-5295882ab86d1748602019507-Coupons-Central.jpg" alt="" className='w-full'/>
         </div>
         <div className='max-w-[1240px] mx-auto grid grid-cols-2'>
          <div>
            <img src="https://assets.myntassets.com/f_webp,w_490,c_limit,fl_progressive,dpr_2.0/assets/images/2025/6/6/64742038-8302-4faa-9c88-fb152154663e1749148574393-Get-35--Off.jpg" alt="" className='w-full'/>
          </div>
          <div>
            <img src="https://assets.myntassets.com/f_webp,w_490,c_limit,fl_progressive,dpr_2.0/assets/images/2025/6/6/911ad1e1-40fe-406e-9488-fc07f5585be11749148524149-Get-40--Off.jpg" alt="" className='w-full'/>
          </div>
         </div>
          <div className='max-w-[1240px] mx-auto'>
            <img src="https://assets.myntassets.com/w_980,c_limit,fl_progressive,dpr_2.0/assets/images/2025/5/30/da2e8c4d-9887-4605-8b95-f0684142a62d1748602019534-OMG-Deals--1-.jpg" alt="" />
          </div>

          <div className='max-w-[1240px] mx-auto mb-4'>
             <HomeSlider/>
          </div>
          <div className='max-w-[1240px] mx-auto mb-4 mt-5 p-2'>
             <DailyUseData/>
          </div>
    </div>
  )
}
