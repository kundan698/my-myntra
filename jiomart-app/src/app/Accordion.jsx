import React from 'react'
import { FiChevronRight } from "react-icons/fi";
import { FaAngleDown } from "react-icons/fa6";
import { CiCirclePlus } from "react-icons/ci";
import { CiCircleMinus } from "react-icons/ci";
import { IoChevronDownOutline } from "react-icons/io5";




export default function Accordion({items,isOpen,onClick}) {
  return (
    <div>
         <div onClick={onClick} className='border-b mb-4 mt-3 shad border-white/25 last:border-b-0 overflow-hidden'>

         <div className='flex justify-between gap-5 items-start  mx-auto  py-4 p-3'>
            <h5>{items.Category}</h5>
            
            <p className={`${isOpen ? "rotate-180  text-[30px]" : "ease-in-out   duration-500  text-[30px]"}`}>{isOpen ?<IoChevronDownOutline />

 : < FiChevronRight />

        }</p>

         
        </div>
        <p className={`text-lg bg-[#ccc] opacity-75 ease-in-out duration-500 max-h-0 ${isOpen ? "max-h-96 p-3" : "max-h-0"}`}>
           welcome
         </p>

         </div>
        
    </div>
  )
}
