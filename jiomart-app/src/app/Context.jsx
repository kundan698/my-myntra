'use client'
import Cookies from 'js-cookie'
import React, { createContext, useEffect, useState } from 'react'
export const MyntraApp = createContext()

export default function Context({children}) {
    const token = Cookies.get('token')
    const [getToken,setToken] = useState(token ?? '')
    const [getWishlist,setWishlist] = useState(JSON.parse(localStorage.getItem('wishlist'))?? [])
    const [Cart,setCart] = useState(JSON.parse(localStorage.getItem('cart'))?? [])
    let obj ={
      getToken,
      setToken,
      getWishlist,
      setWishlist,
      Cart,
      setCart
    }
    useEffect(()=>{
       if(Cart!=='' || Cart!==undefined || Cart!==null){
         localStorage.setItem('cart', JSON.stringify(Cart))
       }
    },[Cart])
    useEffect(()=>{
       if(getWishlist!=='' || getWishlist!==undefined || getWishlist!==null){
         localStorage.setItem('wishlist',JSON.stringify(getWishlist))
       }
    },[getWishlist])

    useEffect(()=>{
         if(getToken!=='' || getToken!==undefined || getToken!==null){
             Cookies.set('token', getToken)
         }
    },[getToken])
  return (
    <MyntraApp.Provider value={obj}>
      {children}
    </MyntraApp.Provider>
  )
}
