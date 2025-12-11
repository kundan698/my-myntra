'use client'
import { MyntraApp } from '@/app/Context'
import axios from 'axios'
import { useParams } from 'next/navigation'
import React, { useContext, useEffect, useState } from 'react'
import { IoMdStar } from "react-icons/io";
import { GoHeartFill } from "react-icons/go";
import swal from 'sweetalert';
import { CiHeart } from "react-icons/ci";

export default function page() {
  const { getWishlist, setWishlist } = useContext(MyntraApp)
  const [getData, setData] = useState([])
  const [getPath, setPath] = useState(``)
  const [getMessage,setMessage] = useState([])
  const Params = useParams()
  const id = Params.id
  const ApiData = () => {
    axios.get(`http://localhost:7777/website/daily-use-product/view-product`)
      .then((ress) => {
        return ress.data
      })
      .then((finalRess) => {
        if (finalRess.status == 1) {
          setData(finalRess.data)
          setPath(finalRess.path)
          setMessage(finalRess.message)
        }
      })
  }
  const FilterData = getData.filter((ele) => ele._id == id)


  useEffect(() => {
    ApiData()
  }, [id])
  const checkWishlist = getWishlist.filter((ids) => ids.id == id)
  return (
    <div>
      {FilterData.length >= 1 ?
        FilterData.map((items, index) => {
          return (
            <>

              <ApiDataFounds message = {getMessage} items={items} path={getPath} key={index} checkWishlist={checkWishlist} />

            </>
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
  )
}

const ApiDataFounds = ({message, items, path, checkWishlist }) => {
  const { getWishlist, setWishlist,Cart,setCart } = useContext(MyntraApp)
  let checkProduct = Cart.filter((e)=>e.id==items._id)
  const [getQuantity,setQuantity] = useState(checkProduct.length==0 ? 1 : checkProduct[0].QTY)
  const WishlistData = getWishlist.filter((e)=>e.id==items._id)
  const [AddWishlist,updateWishlist] = useState(WishlistData.length==0 ? 1 : WishlistData[0].QTY)
   
  /* Wishlist Added Progamming start....................... */
  const CheckWishlists = ()=>{
        if(WishlistData.length==0){
           let Objects = {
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
         if(window.confirm(`Are you sure wants to add Wishlist`)){
           
            setWishlist([...getWishlist,Objects])
            swal("Wou..?", `Wishlist data added successfully`, "success");
        }
        }  
  }

  useEffect(()=>{
      if(WishlistData.length==1){
         if(AddWishlist>=1){
           let addWishData = getWishlist.filter((wish)=>{
              if(wish.id==items._id){
                 wish['QTY'] = AddWishlist
              }
              return wish
           })
           setWishlist(addWishData)
         }
         else{
           let MyWishlist = getWishlist.filter((eve)=>eve.id!==items._id)
           setWishlist(MyWishlist)
         }
      }
  },[AddWishlist])
  /* Wishlist Added Progamming closed ..........................*/


  /* Cart Data Added Progamming Start......................... */
  let CartData = ()=>{
     if(checkProduct.length==0){
       let Object = {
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
        if(window.confirm(`Are you sure wants to add Product`)){
            setCart([...Cart,Object])
           
            swal("Yeah..?", `${message}`, "success");
        }
        
        
     }
  }
  useEffect(()=>{
     if(checkProduct.length==1){
        if(checkProduct>=1){
           let filterProductData = Cart.filter((value)=>{
              if(value.id==items._id){
                 value['QTY'] = getQuantity
              }
              return value
           })
           setCart(filterProductData)
        }
        else{
           let filterApi = Cart.filter((i)=>i.id!==items._id)
           setCart(filterApi)
        }
     }
  },[getQuantity])

  /* Cart Data Added Programming closed......................... */

  return (
    <>
      <div className='max-w-[1320px] mx-auto grid grid-cols-2 gap-4 mt-7'>
        <div className='p-2 grid grid-cols-2 gap-4'>

          {items.ProductGallery.map((img, index) => {
            return (
              <div key={index} className='p-2 cursor-pointer'>
                <img src={`http://localhost:7777/uploads/daily-use-product/${img}`} alt="no image" className='h-[350px] w-[100%]'  />
              </div>
            )
          })}





        </div>
        <div className='p-2 '>
          <h5 className='font-bold text-black text-[25px]'>Tokyo Talkies</h5>
          <p className='text-[#535665] text-[20px]'>Round Neck Sheath Mini Dress</p>
          <div className='border-1 mt-2 mb-2 border-solid border-[#ccc] flex gap-1 text-[#9d9a9a] items-center w-[150px] justify-center'>
            <IoMdStar className='text-[#14958f]' />
            <p className='font-bold text-black'>4.5 </p>

            <p>|</p>
            <p>6 Rattings</p>
          </div>
          <div className='border-t-1 border-solid border-[#ccc]'>

          </div>

          <div className='mt-2'>
            <p className='text-[18px] text-[#000] px-2 font-bold'>Rs.1244 <span className='text-[18px] font-[400] text-[#535665] px-2 line-through'>Rs.2300</span> <span className='uppercase text-[#ff9964] font-bold text-[18px]'>(55% OFF)</span></p>
            <h5 className='text-[#03a695] font-bold p-2 text-[14px]'>inclusive of all taxes</h5>

            <div className='flex gap-5'>
              {checkProduct.length == 0 ?

                <>
                  <button type='button' onClick={CartData} className='uppercase flex rounded justify-center gap-2 items-center cursor-pointer w-[250px] text-[15px] text-center bg-[#ff3e6c] p-4 font-bold text-white'>
                    add to bag


                  </button>

                </>

                :

                <>


                  <input max={5} type='number' value={getQuantity} onChange={(event) => setQuantity(event.target.value)} className='border w-[100px] rounded' />







                </>
              }

              {checkWishlist.length == 1 ?

                <>

                  <button className='uppercase w-[200px] flex items-center justify-center  cursor-pointer border-1 border-solid border-[#ccc] rounded p-4 bg-[#58585b] text-white text-[15px] gap-4 text-center font-bold '> <GoHeartFill className='mx-3 text-[20px] text-red-800  font-bold' />

                    wishlist</button>

                </>

                :


                <>
                  <button type='button' onClick={CheckWishlists} className='uppercase w-[200px] flex items-center justify-center  cursor-pointer border-1 border-solid border-[#ccc] rounded p-4 text-[#58585b] text-[15px] gap-4 text-center font-bold '><CiHeart className='text-[18px]' />

                    wishlist</button>
                </>
              }

            </div>


          </div>
          <div className='border-t-1 border-solid border-[#ccc] mt-7 mb-3'>
            <div className='p-2 w-[500px]'>
              <h5 className='text-[#282c3f] uppercase font-bold'>Product Details</h5>
              <p className='text-[#282c3f] '>This co-ords set consists of T-shirt and Trousers
                Lavender solid T-shirt ,has a round neck, sleeveless
                Lavender solid Joggers ,has 2 pockets and a slip-on closure</p>
            </div>
          </div>
        </div>

      </div>
    </>
  )
}
