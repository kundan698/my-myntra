'use client'
import React from 'react'
import { RiArrowLeftSFill } from "react-icons/ri";
import { RiArrowRightSFill } from "react-icons/ri";

export default function FlatModal({ getModal, setModal }) {
    return (
        <div>
            <div className='bg-[#fdeced] fixed w-[600px] rounded-[8px_0px_0px_8px] animate__animated animate__fadeInRight h-[300px] z-[9999999] shadow-lg right-0 top-[20%]'>

                 <div className='mx-[5%]'>
                    <div className='flex justify-evenly gap-4 mt-[5%] items-center'>
                       <div>
                          <p className='text-[#535766] text-[14px] font-bold'>Avail Upto</p>
                          <h5 className='text-[#535766] text-[40px] font-[900]'>300 OFF</h5>
                       </div>
                       <div>
                        <img src="https://assets.myntassets.com/assets/images/2022/9/2/296a7d09-0836-4b1c-a7de-42f277aee4f81662057466127-Frame-98.png" alt="" className='h-[130px] w-[150px]' />
                       </div>
                    </div>
                    <div className='p-4 mx-[10%]'>
                        <h5 className='text-[#535766] font-bold text-[14px]'>Coupon Code: <span className='text-[#535766] font-[900] text-[20px]'>FLAT300</span></h5>
                        <p className='text-[12px] text-[#535766]'>Applicable on your first order</p>
                    </div>
                    <div className='border-t-1 w-[600px] border-solid border-[#ccc]'>

                    </div>
                 </div>

                <div onClick={() => setModal(!getModal)} className='fixed cursor-pointer text-center bg-[#535766]  w-[50px] p-2 h-[300px] left-0 top-[0%]  z-[99999] '>

                <RiArrowRightSFill className='text-white text-[50px] mx-[-10px]   font-bold' />
 

                <h5 className='upto text-center '>upto Rs.300 off</h5>

            </div>

            </div>
            
        </div>
    )
}
