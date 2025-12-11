'use client'
import React, { useContext, useEffect, useState } from 'react'
import { SlUser } from "react-icons/sl";

import { CiHeart } from "react-icons/ci";
import { BsHandbag } from "react-icons/bs";
import MenModal from '../Modal/MenModal';
import { TbMenuDeep } from "react-icons/tb";
import 'animate.css';
import axios from 'axios';
import Link from 'next/link';
import Popup from '../Modal/Popup';
import { MyntraApp } from '../Context';
import { useRouter } from 'next/navigation';
import { GoHeartFill } from "react-icons/go";
import StudioModa from '../Modal/StudioModa';



export default function Header() {
  const {getWishlist,setWishlist,Cart,setCart} = useContext(MyntraApp)
  const [getMen, setMen] = useState(false)
  const [getPopup, setPopup] = useState(false)
  const [getStudio,setStudio] = useState(false)
  const [getTop, setTop] = useState([])
  const menTopWearData = () => {
    axios.get(`http://localhost:7777/website/men-topwear-category/find-topwear-category`)
      .then((ress) => {
        return ress.data
      })
      .then((finalRess) => {
        if (finalRess.status == 1) {
          setTop(finalRess.data)
        }
      })
  }
  const [getFestive, setFestive] = useState([])
  const findFestiveData = () => {
    axios.get(`http://localhost:7777/website/festive-web-category/find-festive-data`)
      .then((ress) => {
        return ress.data
      })
      .then((FinalRess) => {
        if (FinalRess.status == 1) {
          setFestive(FinalRess.data)
        }
      })
  }
  useEffect(() => {
    menTopWearData()
    findFestiveData()
  }, [])

   const [getScroll,setScroll] = useState(false)
   useEffect(()=>{
    window.onscroll = (()=>{
       let scrollHeight = scrollY
       if(scrollHeight>=200){
          setScroll(true)
       }
       else{
         setScroll(false)
       }
    })
   },[getScroll])

   const {getToken,setToken} = useContext(MyntraApp)
   let Condition = `Are you sure wants to Logout`
   let LogoutToken = ()=>{
   
        if(window.alert(`${Condition}`)){
           setToken(getToken=='')
       }
   
       
   }

   const Routes = useRouter()

   useEffect(()=>{
    
     if(getToken=='' ||  getToken==undefined || getToken==null){
        Routes.push('/')
     }
   },[getToken])


   /* 
    bottom category data find progamming start
   
   */

    const [getBottomWear,setBottomWear] = useState([])
    const findBottomData = ()=>{
       axios.get(`http://localhost:7777/website/bottom-wear-category/find-bottom-category`)
       .then((ress)=>{
           return ress.data
       })
       .then((finalRess)=>{
          if(finalRess.status==1){
              setBottomWear(finalRess.data)
          }
       })
    }

    useEffect(()=>{
       findBottomData()
    },[])

  
  return (
    <>

      {getPopup ? <Popup getPopup={getPopup} setPopup={setPopup} /> : ''}
      {getStudio ? <StudioModa getStudio={getStudio} setStudio={setStudio}/> : ''}


      
      
      <>
       
       <nav className="bg-white border-b-1 border-solid border-[#ccc] z-[99999] sticky top-0 ">

        <div className="max-w-screen-xl  flex flex-wrap items-center gap-3 justify-between mx-auto p-2 ">
          <Link href="/" className="flex items-center space-x-3 rtl:space-x-reverse">
            <img src="https://aartisto.com/wp-content/uploads/2020/11/myntra.png" className="h-[60px] w-[60px]" alt="" />

          </Link>

          <div className="flex md:order-2 text-white space-x-3 md:space-x-0 rtl:space-x-reverse">

            <button onClick={() => setPopup(!getPopup)} data-collapse-toggle="navbar-cta" type="button" className="inline-flex items-center  w-10 h-10 justify-center mt-3 mb-3 text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 text-[40px] focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600" aria-controls="navbar-cta" aria-expanded="false">
              <span className="sr-only">Open main menu</span>

              <TbMenuDeep className='text-[60px] text-black font-[900]' />


            </button>
          </div>

          <div className="items-center justify-between hidden w-full md:flex md:w-auto md:order-1" id="navbar-cta">
            <ul className="flex flex-col font-medium  p-4 md:p-0 mt-8 pt-3 border border-gray-100 rounded-lg bg-gray-50 md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0 md:bg-white text-black dark:border-gray-700 ul_items">
              <li className='relative' onClick={() => setMen(!getMen)}>
                <a className="block py-2 px-3 md:p-0 text-white bg-blue-700 rounded-sm md:bg-transparent md:text-blue-700 cursor-pointer md:dark:text-blue-500" aria-current="page">Men</a>
                <div className="lines"></div>
                <div id='menus'>
                  <div className='bg-[rgba(0,0,0,0.4)] h-[100vh]  left-[-183px] top-[30px]  w-[1352px] z-[999999] absolute'>

                  </div>
                  <div className="bg-white border-t-1 border-solid border-[#f2f1f1] w-[1100px] absolute  z-[99999999]  top-[29px] rounded-b-[2px] left-[-40px] animate__animated animate__fadeInLeft">
                    <div className='grid grid-cols-5'>
                      <div className='p-2'>
                        <h5 className='text-[#e7094fcc] p-2 mx-4 font-bold text-[14px]'>Topwear</h5>
                        <div className=' border-b-1  border-solid border-[#cccc] p-2 relative'>
                          <div className="absolute h-[2.2px] w-[100px] bg-[#e7094fcc] left-[15%] bottom-[-1.5px]"></div>
                          {getTop.map((items, index) => {
                            return (
                              <div className='' key={index}>
                                <Link className='block mx-4 z-[999999] ' href={`/men-topwear-category/${items.slug}`} key={index}>
                                  <h5 className='font-[500] capitalize ltr' title={items.CategoryName}>{items.CategoryName}</h5>
                                </Link>
                              </div>
                            )
                          })}
                        </div>
                        <h5 className='text-[#e7094fcc] p-2 mx-4 font-bold text-[14px]'>Indian & Festivewear</h5>

                        {getFestive.map((items, index) => {
                          return (
                            <div className='' key={index}>
                              <Link className='block mx-5 z-[999999] ' href={`/men-festive-data/${items.slug}`} key={index}>
                                <h5 className='font-[500] capitalize ltr' title={items.CategoryName}>{items.CategoryName}</h5>
                              </Link>
                            </div>
                          )
                        })}
                      </div>
                      <div className='bg-[f9f8fd]'>
                         <h5 className='text-[#e7094fcc] p-2 mt-3 mx-3 font-bold text-[14px]'>Men Bottom Wear</h5>

                        {getBottomWear.map((items, index) => {
                          return (
                            <div className='' key={index}>
                              <Link className='block mx-5 z-[999999] ' href={`/men-festive-data/${items.slug}`} key={index}>
                                <h5 className='font-[500] capitalize ltr' title={items.CategoryName}>{items.CategoryName}</h5>
                              </Link>
                            </div>
                          )
                        })}
                      </div>
                      <div>


                      </div>
                      <div></div>
                      <div></div>
                    </div>



                  </div>
                </div>

              </li>
              <li className='relative'>
                <a className="block py-2 px-3 md:p-0 text-gray-900 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-700 md:dark:hover:text-blue-500 dark:text-white dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent dark:border-gray-700">Women</a>
                <div className="lines1"></div>
                <div id='menus'>
                  <div className='bg-[rgba(0,0,0,0.4)] h-[100vh]  left-[-242px] top-[30px]  w-[1351px] z-[999999] absolute'>

                  </div>
                  <div className="bg-white border-t-1 fixed border-solid border-[#f2f1f1] h-[450px] w-[1100px] z-[99999999]  top-[29px]  left-[-100px]"></div>
                </div>
              </li>
              <li className='relative'>
                <a className="block py-2 px-3 md:p-0 text-gray-900 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-700 md:dark:hover:text-blue-500 dark:text-white dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent dark:border-gray-700">kids</a>
                <div className="lines"></div>
                <div id='menus'>
                  <div className='bg-[rgba(0,0,0,0.4)] h-[100vh]  left-[-330px] top-[30px]  w-[1354px] z-[999999] absolute'>

                  </div>
                  <div className="bg-white border-t-1 fixed border-solid border-[#f2f1f1] h-[450px] w-[1100px] z-[99999999]  top-[29px]  left-[-170px]"></div>
                </div>
              </li>

              <li>
                <a href="#" className="block py-2 px-3 md:p-0 text-gray-900 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-700 md:dark:hover:text-blue-500 dark:text-white dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent dark:border-gray-700">Beauty</a>
                <div className="lines3"></div>
                <div id='menus'>
                  <div className='bg-[rgba(0,0,0,0.4)] h-[100vh]  left-[-390px] top-[30px]  w-[1353px] z-[999999] absolute'>

                  </div>
                  <div className="bg-white border-t-1 fixed border-solid border-[#f2f1f1] h-[450px] w-[1100px] z-[99999999]  top-[29px]  left-[-210px]"></div>
                </div>
              </li>
              <li>
                <a href="#" className="block py-2 px-3 md:p-0 text-gray-900 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-700 md:dark:hover:text-blue-500 dark:text-white dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent dark:border-gray-700">genz</a>
                <div className="lines4"></div>
                <div id='menus'>
                  <div className='bg-[rgba(0,0,0,0.4)] h-[100vh]  left-[-470px] top-[30px]  w-[1351px] z-[999999] absolute'>

                  </div>
                  <div className="bg-white border-t-1/2 fixed border-solid border-[#f2f1f1] h-[450px] w-[1100px] z-[99999999]  top-[29px]  left-[-310px]"></div>
                </div>
              </li>
              <li className='relative mystudio cursor-pointer' onClick={()=>setStudio(!getStudio)}>
                <a href="#" className="block py-2 px-3 md:p-0 text-gray-900 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-700 md:dark:hover:text-blue-500 dark:text-white dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent dark:border-gray-700">Studio</a>
                <div className="absolute h-[3px] bg-[#ef3e3e] studio left-[-13px] top-[55px] w-[60px]"></div>
                <div className="new uppercase text-[#ef3e3e] text-[10px] top-[-2px] right-[-12px] font-bold">
                  New
                </div>
              </li>
              <li>
                <div className="w-full max-w-sm min-w-[400px]">
                  <div class="relative flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="absolute w-5 h-5 top-2.5 left-2.5 text-slate-600">
                      <path d="M10.5 3.75a6.75 6.75 0 1 0 0 13.5 6.75 6.75 0 0 0 0-13.5ZM2.25 10.5a8.25 8.25 0 1 1 14.59 5.28l4.69 4.69a.75.75 0 1 1-1.06 1.06l-4.69-4.69A8.25 8.25 0 0 1 2.25 10.5Z" />
                    </svg>

                    <input
                      className="w-[360px] bg-[#f5f5f6] placeholder:text-[#8b8b8b] text-slate-700 text-sm  rounded-md pl-10 pr-3 py-2 transition duration-300 ease focus:outline-none focus:bg-transparent  focus:border border-solid border-[#ccc]"
                      placeholder="Search for products, brands & more"
                    />


                  </div>
                </div>
              </li>
              {!getToken ?

              <>
               <li className='relative mypro mt-1'>
                <SlUser className='mx-3 text-[15px] font-bold' />
                <p href="" className='text-[12px] text-center capitalize font-bold'>Profile</p>
                <div className=" absolute h-[4px] top-[50px] w-[100%] bg-[#f62a5a] pro"></div>
                 {getToken ? 

                 <>

                 <div className="profile shadow-lg">
                  <div className='p-2'>
                    <div className='border-b-1 border-solid border-[#ccc] p-2'>
                      <p className='text-[#555151] font-bold text-[14px] p-2'>Hello Kundan Kumar</p>
                      <h5 className='text-[14px] text-[#555151] mx-2'>+91-9693627042</h5>
                      
                    </div>
                    <div className='p-2 text-[#555151] text-[14px] border-b-1 border-solid border-[#ccc] order cursor-pointer'>
                      <p className='list' title='orders'>Orders</p>
                      <p className='list' title='Wishlist'>Wishlist</p>
                      <p className='list' title='Gift Cards'>Gift Cards</p>
                      <p className='list' title='Contact Us'>Contact Us</p>
                     
                      <div className='flex gap-2'>
                         <p className='list' title='Myntra Insider'>Myntra Inider</p>
                          <p className='bg-[#f73d68] text-white rounded w-[40px] text-center text-[12px] h-[18px]'>New</p>
                      </div>
                    </div>
                    <div className='p-2 text-[#555151] text-[14px] order cursor-pointer'>
                        <p>Myntra Credit</p>
                        <p>Coupons</p>
                        <p>Saved Cards</p>
                        <p>Saved VPA</p>
                        <p>Saved Addresses</p>
                         <div className=' '>
                             
                              <button onClick={LogoutToken} type='button' className='hover:underline  cursor-pointer'>Logout
                            
                             
                        </button>
                         </div>
                        
                    </div>
                  </div>
                </div>
                 
                 </>
                 
                 :

                 <>
                  <div className="profile shadow-lg">
                  <div className='p-2'>
                    <div className='border-b-1 border-solid border-[#ccc] p-2'>
                      <p className='text-[#555151] font-bold text-[12px] p-2'>Welcome</p>
                      <h5 className='text-[12px] text-[#555151] mx-2'>To access account and manage orders</h5>
                      <div className='border-1 border-solid border-[#ccc] p-2 mx-2 mt-3 w-[130px]'>
                         
                       <button className=' uppercase text-[14px] mb-1  flex font-bold text-center justify-center'>
                           
                           <Link href={`/user-authentication`} className=''>
                               <p className='text-[#f73d68]'>Login /</p>
                           </Link>
                           <Link href={'/sign-in'} className='text-[#f73d68]'>
                             
                               <p className='text-[#f73d68]'> signup</p>
                           </Link>
                        </button>

                      </div>
                    </div>
                    <div className='p-2 text-[#555151] text-[14px] border-b-1 border-solid border-[#ccc] order cursor-pointer'>
                      <p className='list' title='orders'>Orders</p>
                      <p className='list' title='Wishlist'>Wishlist</p>
                      <p className='list' title='Gift Cards'>Gift Cards</p>
                      <p className='list' title='Contact Us'>Contact Us</p>
                     
                      <div className='flex gap-2'>
                         <p className='list' title='Myntra Insider'>Myntra Inider</p>
                          <p className='bg-[#f73d68] text-white rounded w-[40px] text-center text-[12px] h-[18px]'>New</p>
                      </div>
                    </div>
                    <div className='p-2 text-[#555151] text-[14px] order cursor-pointer'>
                        <p>Myntra Credit</p>
                        <p>Coupons</p>
                        <p>Saved Cards</p>
                        <p>Saved VPA</p>
                        <p>Saved Addresses</p>
                    </div>
                  </div>
                </div>
                 </>
                 }
                
              </li>
              
              </>
              
              :
             <>

             <li className='relative mypro mt-1'>
                <SlUser className='mx-3 text-[15px] font-bold' />
                <p href="" className='text-[12px] text-center capitalize font-bold'>User</p>
                <div className=" absolute h-[4px] top-[50px] w-[100%] bg-[#f62a5a] pro"></div>
                 {getToken ? 

                 <>

                 <div className="profile shadow-lg">
                  <div className='p-2'>
                    <div className='border-b-1 border-solid border-[#ccc] p-2'>
                      <p className='text-[#555151] font-bold text-[14px] p-2'>Hello Kundan Kumar</p>
                      <h5 className='text-[14px] text-[#555151] mx-2'>+91-9693627042</h5>
                      
                    </div>
                    <div className='p-2 text-[#555151] text-[14px] border-b-1 border-solid border-[#ccc] order cursor-pointer'>
                      <p className='list' title='orders'>Orders</p>
                      <p className='list' title='Wishlist'>Wishlist</p>
                      <p className='list' title='Gift Cards'>Gift Cards</p>
                      <p className='list' title='Contact Us'>Contact Us</p>
                     
                      <div className='flex gap-2'>
                         <p className='list' title='Myntra Insider'>Myntra Inider</p>
                          <p className='bg-[#f73d68] text-white rounded w-[40px] text-center text-[12px] h-[18px]'>New</p>
                      </div>
                    </div>
                    <div className='p-2 text-[#555151] text-[14px] order cursor-pointer'>
                        <p>Myntra Credit</p>
                        <p>Coupons</p>
                        <p>Saved Cards</p>
                        <p>Saved VPA</p>
                        <p>Saved Addresses</p>
                        <button onClick={()=>setToken(getToken=='')} type='button' className='hover:underline cursor-pointer'>Logout</button>
                    </div>
                  </div>
                </div>
                 
                 </>
                 
                 :

                 <>
                  <div className="profile shadow-lg">
                  <div className='p-2'>
                    <div className='border-b-1 border-solid border-[#ccc] p-2'>
                      <p className='text-[#555151] font-bold text-[12px] p-2'>Welcome</p>
                      <h5 className='text-[12px] text-[#555151] mx-2'>To access account and manage orders</h5>
                      <div className='border-1 border-solid border-[#ccc] p-2 mx-2 mt-3 w-[130px]'>
                       <button className=' uppercase text-[14px] mb-1  flex font-bold text-center justify-center'>
                           
                           <Link href={`/user-authentication`} className=''>
                               <p className='text-[#f73d68]'>Login /</p>
                           </Link>
                           <Link href={'/sign-in'} className='text-[#f73d68]'>
                             
                               <p className='text-[#f73d68]'> signup</p>
                           </Link>
                        </button>

                      </div>
                    </div>
                    <div className='p-2 text-[#555151] text-[14px] border-b-1 border-solid border-[#ccc] order cursor-pointer'>
                      <p className='list' title='orders'>Orders</p>
                      <p className='list' title='Wishlist'>Wishlist</p>
                      <p className='list' title='Gift Cards'>Gift Cards</p>
                      <p className='list' title='Contact Us'>Contact Us</p>
                     
                      <div className='flex gap-2'>
                         <p className='list' title='Myntra Insider'>Myntra Inider</p>
                          <p className='bg-[#f73d68] text-white rounded w-[40px] text-center text-[12px] h-[18px]'>New</p>
                      </div>
                    </div>
                    <div className='p-2 text-[#555151] text-[14px] order cursor-pointer'>
                        <p>Myntra Credit</p>
                        <p>Coupons</p>
                        <p>Saved Cards</p>
                        <p>Saved VPA</p>
                        <p>Saved Addresses</p>
                    </div>
                  </div>
                </div>
                 </>
                 }
                
              </li>
             
             </>

              
            }
               {getWishlist.length>=1 ? 
                <>
                <Link href={`/wishlist`}>
                <li className='relative'>
                <GoHeartFill className='mx-4  text-red-700 text-[20px]  font-bold' />
 
                <p className='text-[12px] text-center capitalize font-bold'>Wishlisted</p>
                  <div className='absolute h-[15px] w-[15px] top-[-6px] right-[13px] bg-[#ef5d47] rounded-[2px]'>
                     <p className='text-white text-[12px] text-center'>{getWishlist.length}</p>
                  </div>
              </li>
              </Link>
                </>
               :
                <>
                 
                 <Link href={`/wishlist`}>
                <li>
                <CiHeart className='mx-3 text-[20px]  font-bold' />
                <p className='text-[12px] text-center capitalize font-bold'>Wishlist</p>
              </li>
              </Link>
                
                 </>

               }

               {Cart.length>=1  ? 
               
               <>
                <Link href={`/cart-details`}>
                 <li className='mt-1 relative'>
                <BsHandbag className='mx-2 text-[18px] font-bold ' />
                <p className='text-[12px] text-center capitalize font-bold'>Cart
                  <div className="cart ">
                    <p className='text-white text-center text-[12px] font-bold mt-[1px]'>{Cart.length}</p>
                  </div>
                </p>
              </li>
                </Link>
               </>
               :

               <>
               <Link href={`/cart-details`}>

               <li className='mt-1 relative'>
                <BsHandbag className='mx-2 text-[18px] font-bold ' />
                <p className='text-[12px] text-center capitalize font-bold'>Bag
                  
                </p>
              </li>
               
               </Link>
               
               </>
               }
              
              

            </ul>
          </div>

        </div>
       </nav>
      
      </>
      
      

      



    </>
  )
}
