'use client'
import React, { useState } from 'react'
import 'animate.css';
import Accordion from '../Accordion';



export default function Popup({getPopup,setPopup}) {
   
   const data = [
     {
      Category:'Men',
      SubCategory:{
        SubCat1:'Topwear',
        SubCat2:'Indian & Festive Wear',
        SubCat3:'Bottomwear',
        SubCat4:'Innerwear & Sleepwear',
        SubCat5:'Footwear',
        SubCat6:'Personal Care & Grooming',
        SubCat7:'Watches'
      }
     },
      {
      Category:'Women',
      SubCategory:{
        SubCat1:'Indian & Fusion Wear',
        SubCat2:'Belts, Scraves & More',
        SubCat3:'Watches & Wearables',
        SubCat4:'Innerwear & Sleepwear',
        SubCat5:'Footwear',
        SubCat6:'Personal Care & Grooming',
        SubCat7:'Watches'
      }
     }
   ]
   const [getOpen,setOpen] = useState(-1)
   const ShowAns = (index)=>{
        setOpen(index)
        console.log(index)
   }
  return (
    <div>
        <div className='bg-[rgba(0,0,0,0.5)] z-[9999] fixed h-full w-full' onClick={()=>setPopup(!getPopup)}>

        </div>
        <div className='bg-white  h-full w-[350px] fixed z-[99999] animate__animated animate__fadeInLeft'>
          <div className='sign'>
            <div className='uppercase text-[#de179c] gap-2 p-2 font-bold text-[10px] flex justify-end '>
               <h5 className='mt-[30%]'>sign up.</h5>
               <h5 className='mt-[30%]'>Login</h5>
            </div>
          </div>
          <div>
             {data.map((items,index)=>{
                return(
                 
                    <Accordion  items={items} onClick={()=>ShowAns(index)} isOpen={getOpen===index}/>
                
                )
             })}
            
          </div>


        </div>
    </div>
  )
}
