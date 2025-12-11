'use client'
import React from 'react'
import GallerySlider from '../CarouselFolder/GallerySlider'

export default function GalleryModal({getGallery,setGallery}) {
  return (
    <div>
        <div className='bg-[rgba(0,0,0,0.5)] h-full w-full fixed z-[999]' onClick={()=>setGallery(!getGallery)}>

        </div>
        <div className='bg-white h-full w-[1000px] fixed z-[99999] shadow-2xl left-[15%] top-[75px]'>

           {/*  <GallerySlider/> */}

        </div>
    </div>
  )
}
