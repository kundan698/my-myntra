'use client'
import React, { useContext, useEffect, useState } from 'react'
import { RxCross1 } from "react-icons/rx";
import WishlistModal from '../Modal/WishlistModal';
import { MyntraApp } from '../Context';
import { ToastContainer, toast } from 'react-toastify';
import swal from 'sweetalert';
import Link from 'next/link';
import { useRouter } from 'next/navigation';


export default function Wishlist() {
   const [getWish, setWish] = useState(false)
   const { getWishlist, setWishlist, getToken } = useContext(MyntraApp)

   let Route = useRouter()

   useEffect(() => {
      if (getToken == '' || getToken == undefined || getToken == null) {
         Route.replace(`/user-authentication`)
      }
   }, [getToken])

   return (
      <div>
         {getWish ? <WishlistModal getWish={getWish} setWish={setWish} /> : ''}
         <div className='max-w-[1240px] mx-auto grid grid-cols-5 gap-5 pt-[5%]'>
            {getWishlist.length >= 1 ?

               getWishlist.map((items, index) => {
                  return (
                     <WishListData items={items} key={index} getWish={getWish} setWish={setWish} />
                  )
               })
               :

               <div className='w-full'>
                  <div className='fixed left-[35%] w-[400px] top-[30%] mx-auto'>
                     <div>
                        <h5 className='font-bold mb-6 text-center text-[18px]'>YOUR WISHLIST IS EMPTY</h5>
                        <p className='text-center'>Add items that you like to your wishlist. Review them anytime and easily move them to the bag.</p>
                        <img src="https://assets.myntassets.com/assets/images/2021/5/24/df66b668-d952-4881-a2ae-7041c96043861621846711169-return_request.png" alt="" className='h-[200px] w-[200px] mx-[25%] p-4' />

                        <Link href={'/'}>
                           <button className='uppercase text-[#e80f57] table mx-auto border-1 border-solid font-bold border-[#e80f57] rounded p-3 w-[300px] text-center'>continue shopping</button>
                        </Link>
                     </div>
                  </div>
               </div>
            }

         </div>
         <ToastContainer className={'fixed right-2 top-[20%]'} />
      </div>
   )
}

const WishListData = ({ items, getWish, setWish }) => {
   const { getWishlist, setWishlist, } = useContext(MyntraApp)
   let delid = getWishlist.filter((ele) => ele.id !== items.id)

   let delData = () => {
      if (window.confirm('are you sure wants to delete')) {
         setWishlist(delid)
         swal("Oops?", `Wishlisted data removed successfully`, "success");
      }
   }
   const checkProduct = getWishlist.filter((e) => e.id == items.id)
   const [getQuantity, setQuantity] = useState(checkProduct.length == 0 ? 1 : checkProduct[0].QTY)
   let WishListData = function () {
      if (checkProduct.length == 0) {
         let obj = {
            QTY: getQuantity,
            ProductName: items.ProductName,
            ProductDescription: items.ProductDescription,
            ProductImage: path + items.ProductImage,
            ProductDiscount: items.ProductDiscount,
            ProductPrice: items.ProductPrice,
            ProductMRP: items.ProductMRP,
            ProductRatting: items.ProductRatting,
            ProductSize: items.ProductSize,
            ProductColor: items.ProductColor,
            id: items._id
         }
         setWishlist([...getWishlist,obj])


      }
   }
   useEffect(()=>{
       if(checkProduct.length==1){
           if(getQuantity==1){
             let filterDatas = getWishlist.filter((value)=>{
                 if(value.id==items.id){
                     value['QTY'] = getQuantity
                 }
                 return value
             })
             setWishlist(filterDatas)
           }
           else{
             let WishlistAdded = getWishlist.filter((Result)=>Result.id!==items.id)
             setWishlist(WishlistAdded)
           }
       }

   },[getQuantity])

   return (
      <>

         <div className='bg-white relative rounded shadow border-1 border-solid border-[#ccc] '>
            <div className="del">
               <RxCross1 title='delete' className='text-center mt-2 mx-[7px] cursor-pointer' onClick={delData} />

            </div>
            <div className='wish cursor-pointer'>
               <img src={items.ProductImage} alt="" />
            </div>
            <div>
               <div>
                  <p className='text-[14px] overflow-hidden p-2'>French Connection Men Pre</p>
                  <div className=' '>
                     <p className='text-[14px] text-[#000] px-4 mb-5 font-bold'>Rs.999<span className='text-[12px] font-[400] text-[#afaeae] px-2 line-through'>Rs.1999</span> <span className='uppercase text-[#ff9964] font-[400] text-[12px]'>(34% OFF)</span></p>
                  </div>
                  <div className='border-b-1 border-solid border-[#ccc] mt-2'>

                  </div>

                  {checkProduct.length==0 ?
                  <>
                   <div>
                      <div className='p-2'>
                     <button  type='button' className='uppercase cursor-pointer text-[#ff416c] text-[14px] text-center table mx-auto font-bold'>Sounds Good</button>
                  </div>
                   </div>
                  </>
                  :

                  <>
                    <div className='p-2' onClick={WishListData}>
                     <button onClick={()=>setWish(!getWish)} type='button' className='uppercase cursor-pointer text-[#ff416c] text-[14px] text-center table mx-auto font-bold'>move to bag</button>
                  </div>
                   
                  
                  </>
                  }
                  
               </div>
            </div>
         </div>

      </>
   )
}
