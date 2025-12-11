'use client'
import React, { useContext, useEffect, useState, useTransition } from 'react'
import { MdKeyboardArrowDown } from "react-icons/md";
import { RxCross2 } from "react-icons/rx";
import ActivateModal from '../Modal/ActivateModal';
import { RiArrowUpSFill } from "react-icons/ri";
import { MyntraApp } from '../Context';
import { useRouter } from 'next/navigation';

export default function page() {
    const [getActivate,setActivate] = useState(true)
    const {Cart,setCart,getToken} = useContext(MyntraApp)
    const shippingCharge = 10;
    const [getAmount,setAmount] = useState(0)
    const [getMRP,setMRP]  = useState(0)
    const TaxAmount = 15.18
    useEffect(()=>{
       let Amount = 0
       let MRP = 0
       Cart.filter((e)=>{
          Amount+=(e.ProductPrice*e.QTY)
          MRP+=(e.QTY*e.ProductMRP)
          setMRP(MRP)
          setAmount(Amount)
          console.log('my amount',getAmount,Amount)
       })
        
        console.log(getAmount)

    },[Cart])

    const Data = [
      {
        Price:20
      },
      {
        Price:25
      },
      {
        Price:10
      },
      {
        Price:45
      },
    ]
     const Route = useRouter()

   useEffect(()=>{
       if(getToken=='' || getToken==undefined || getToken==null){
          Route.push(`/user-authentication`)
       }
   },[getToken])

   const [Mywishlist,setMywishlist] = useState(false)
   let WishData = ()=>{
         setMywishlist(true)
        if(Mywishlist==true){
           Route.push(`/wishlist`)
        }
   }
    
  return (
   <>
     {getActivate ?  <ActivateModal getActivate = {getActivate} setActivate={setActivate}/> : ''}
       {
         Cart.length>=1 ?  
          <>
          
          <div className='w-full '>

        <div className='max-w-[1000px]  mx-auto grid grid-cols-[60%_auto] '>
            <div className='border-r-1 border-solid border-[#ccc] h-[1000px] p-4'>
                 <div className='  mt-[5%]'>
            <div className='border-1 items-center border-solid border-[#ccc] flex justify-between rounded p-2 bg-[#fff6f4]'>
                <h5 className='text-[14px] text-black'>Check Delivery time & Services</h5>
                <button className='border-1 border-solid border-[#ff426c] uppercase text-center p-2 rounded text-[#ff426c] text-[12px] font-bold'>enter pin code</button>
            </div>
            <div className='border-1 border-solid border-[#ccc] mt-4 flex gap-4 p-2 rounded'>
               <div>
                 <img src="https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcS5eMwRV4VqKkqlG4urizSV4KMD-mU-cwW58LV3cKtnEIm4n5yU" alt="" className='h-[50px] w-[55px]'/>
               </div>
                <div>
                    <h5 className='font-bold text-[#282c3f]'>Availables Offers</h5>
                    <p className='text-[12px] text-[#282c3f]'>10% Instant Discount on BOBCARD Credit Cards & Credit Card EMI on a min spend of ₹3,500. TCA</p>
                      <div className='flex mt-1 items-center'>
                        <h5 className='text-[#ff426c] text-[12px] font-bold cursor-pointer'>Show More
                     </h5>
                      <MdKeyboardArrowDown  className='text-[#ff426c]'/>
                      </div>
                </div>
               
            </div>
              {Cart.length>=1 ? 
                Cart.map((items,index)=>{
                   return(
                     <>
                      <ProductData getMRP={getMRP} getAmount={getAmount} items={items} key={index}/>
                     </>
                   )
                })
              :

              <>
             
               <div className='fixed top-[56%] left-[35%] shadow-[0px_0px_10px_2px_#ccc] rounded-full bg-white p-1 h-[40px] w-[40px] z-[9999]'>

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

            <div className='p-2'>
               <div className='mt-5 relative flex gap-3 items-center'>
                  
                  <h5 className='uppercase text-[12px] text-[#282c3f] font-bold '>Coupons</h5>
                   <div className='border-b-1 border-solid border-[#ccc] w-[300px]'></div>
                  <div className=" absolute h-[3px] left-[20%] top-[8px] bg-[#6d6fd5df] w-[230px]"></div>
                  <RiArrowUpSFill className='absolute text-[#6d6fd5df] right-[137px] top-0 text-[35px]'/> 
 

                  <div className=" h-[25px] w-[50px] rounded-b-[2px] top-[20px] right-[130px] bg-[#6d6fd5df] absolute ">
                     <h5 className='text-white font-bold text-[14px] text-center pt-1'>50%</h5>
                  </div>

               </div>
                <div className='p-2 mt-[15%] flex justify-between items-center border-b-1 border-solid border-[#ccc]'>
                  <div className='flex gap-3 items-center'>
                      <div>
                         <img src="https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcQHn47nDjetKm3-Y2kREJGqJHKvVyRM1RsGauZeNgBd0MAViVeT" alt="" className='h-[20px] w-[20px]' />
                      </div>
                       <div>
                             <h5 className='text-[14px] font-bold'>Apply Coupons</h5>
                          </div>
                  </div>
                  <div>
                    <button className='border-1 p-1 w-[80px] font-bold text-[#ff426c] rounded uppercase text-[12px] text-center border-solid border-[#ff426c]'>apply</button>
                  </div>
                </div>
                <div className=''>
                  <div className='p-2'>
                     <h5 className='text-[12px] text-[#535766] font-bold uppercase'>gifting & personalization</h5>
                  </div>
                  <div className='border-b-1 border-solid border-[#ccc] p-4'>
                     <div className='bg-[#fff1ec]  h-[100px]  rounded mt-4 flex gap-4 items-center w-[400px]'>
                    <div>
                       <img src="https://constant.myntassets.com/checkout/assets/img/gift-big.webp" alt="" className='h-[100px]'/>
                    </div>
                    <div>
                       <p className='font-bold tet-[12px]'>Buying for a loved one?</p>
                       <p className='text-[10px] text-[#535766]'>Gift Packaging and personalised message on card, Only for ₹35</p>
                       <button className='uppercase text-[#ff426c] font-bold text-[10px] cursor-pointer'>add gift package</button>
                    </div>
                  </div>
                  </div>
                  <div className='p-4 border-b-1 border-solid border-[#ccc]'>
                      <div>
                         <h5 className='text-[14px] font-bold text-[#535766]'>Support transformative social work in India</h5>
                      </div>
                      <div className='flex gap-5 items-center mt-3'>
                         <input type="checkbox" />
                          <h5 className='font-bold text-[12px]'>Donate and make a difference</h5>
                      </div>
                      <div className='flex gap-3 mt-4'>
                          {Data.map((items,index)=>{
                             return(
                                <div key={index}>
                                    <div className='border-1 cursor-pointer hover:border-[#ff426c] hover:text-[#ff426c] border-solid border-[#ccc] rounded-[20px] p-2 w-[80px] text-center'>
                           <p className='text-center text-[12px] font-bold'>Rs.{items.Price}</p>
                         </div>
                                </div>
                             )
                          })}
                        
                         
                      </div>
                      <div>
                         <h5 className='text-[#ff426c] text-[12px] p-2 mt-3 font-bold cursor-pointer'>Know More</h5>
                      </div>
                  </div>
                  <div className='p-4 border-b-1 border-solid border-[#ccc]'>
                      <div className='p-2'>
                          <h5 className='text-[12px] font-bold uppercase text-[#535766]'>price details (4 Items)</h5>
                      </div>
                       <div>
                        <div className='flex justify-between mx-1 p-1'>
                            <div>
                               <p className='text-[#535766] text-[12px]'>Total MRP</p>

                            </div>
                            <div>
                               <h5 className='text-[#535766] text-[12px]'>Rs.{getAmount}.00</h5>
                            </div>
                       </div>

                       <div className='flex justify-between mx-1 p-1'>
                            <div>
                               <p className='text-[#535766] text-[12px] '>Shipping Charge</p>

                            </div>
                            <div>
                               <h5 className='text-[#1bac8d] text-[12px]'>-Rs.{shippingCharge}.00</h5>
                            </div>
                       </div>
                       <div className='flex justify-between mx-1 p-1'>
                            <div>
                               <p className='text-[#535766] text-[12px] '>Tax Amount</p>

                            </div>
                            <div>
                               <h5 className='text-[#1bac8d] text-[12px]'>-Rs.{TaxAmount}.00</h5>
                            </div>
                       </div>
                       <div className='flex justify-between mx-1 p-1'>
                            <div>
                               <p className='text-[#535766] text-[12px] '>Coupon Discount</p>

                            </div>
                            <div>
                               <h5 className='text-[#ff426c] text-[12px] '>Apply Coupon</h5>
                            </div>
                       </div>
                        <div className='flex justify-between items-center'>
                            <div className='flex gap-5 p-1 mx-1'>
                                 <h5 className='text-[#535766] text-[12px] '>Platform Fee</h5>
                                 <button className='text-[#ff426c] font-bold text-[12px] cursor-pointer'>Know More</button>
                            </div>
                             <div>
                                <h5 className='text-[#1bac8d] text-[14px]'>FREE</h5>
                             </div>
                        </div>
                       </div>
                  </div>
                  <div className='mt-3 p-2 mx-4'>
                     <div className='flex justify-between items-center'>
                      <h5 className='text-[14px] text-[#3e4152] font-bold'>Total Amount</h5>
                       <h5 className='text-[14px] text-[#3e4152] font-bold'>Rs.{getAmount+shippingCharge+TaxAmount}.00</h5>
                     </div>
                     <button className='bg-[#ff426c] p-2 text-center text-white uppercase rounded w-[430px] mt-3 text-[14px] table mx-auto font-bold'>Place Order</button>
                  </div>
                </div>
            </div>
        
        </div>
    </div>
          
          </>
         :

         <>

          <div className='max-w-[500px] mt-[10%] mx-auto flex flex-col items-center justify-center'>
             <div>
                <div>
                  <img src="https://constant.myntassets.com/checkout/assets/img/empty-bag.webp" alt="" className='h-[150px] w-[150px] mx-[20%]'/>
                   <h5 className='text-[#424553] font-[900] text-center text-[20px]'>Hey, it feels so light!</h5>
                   <p className='text-center text-[14px] text-[#a887ad]'>There is nothing in your bag. Let's add some items.</p>
                   <button type='button' onClick={WishData} className='border-1 border-solid border-[#ff527b] p-2 text-center w-[250px] table mx-auto text-[#ff527b] uppercase text-[14px] font-[900] mt-4'>add items from wishlist</button>
                </div>
             </div>
          </div>
         
         </>
       }
    
   
   </>
  )
}

const ProductData = ({items,getAmount,getMRP})=>{
   const {Cart,setCart} = useContext(MyntraApp)

    const delId = Cart.filter((ids)=>ids.id!==items.id)
    const DelData = ()=>{
        if(window.confirm('Are you sure wants to delete')){
           setCart(delId)
        }
    }
      return(
         <>
         <div className='border-1 relative border-solid mt-4 border-[#ccc] rounded p-2  flex gap-5 '>
                 <div className="crosses absolute right-1 top-2">
                   <RxCross2  className='text-[18px] text-[[#282c3f]' onClick={DelData}/>

                 </div>
                 <div>
                    <img src={items.ProductImage} alt=""  className='h-[150px] w-[100px]'/>
                 </div>
                  <div>
                     <p className='text-[#282c3f] text-[12px] font-bold'>{items.ProductName}</p>
                     <p className='text-[12px]'>{items.ProductDescription}</p>
                      <div className='flex gap-4 mt-2'>
                        <select name="" id="">
                           <option value="">Select Size</option>
                             <option value="">{items.ProductSize}</option>
                          
                        </select>
                      <p className='text-[#282c3f] text-[12px] rounded p-1 w-[50px] bg-[#efeef3] font-bold text-center'>Qty:{items.QTY}</p>
                      </div>
                       <div>
                 
                  <p className='text-[18px] text-[#000]  font-bold'>Rs.{getAmount} <span className='text-[18px] font-[400] text-[#afaeae] px-2 line-through'>Rs.{getMRP}</span> <span className='uppercase text-[#ff9964] font-[400] text-[18px]'>(57% OFF)</span></p>
                  <p className='text-[12px] pt-2 text-[#282c3f]'><span className='font-bold text-[12px]'>7 days</span> return available</p>

               </div>
                  </div>

                </div>
         </>
      )
}
