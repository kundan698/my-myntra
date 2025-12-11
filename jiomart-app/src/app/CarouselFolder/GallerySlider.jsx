'use client'
import Link from "next/link";
import React from "react";
import Slider from "react-slick";

export default function GallerySlider({items}) {
  var settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    initialSlide: 0,
    autoplay:true,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  };
  console.log(items,'items data')
  return (
    <div className="slider-container">
      <Slider {...settings}>
         {items.ProductGallery.map((img,index)=>{
             return(
                <div key={index}>
                 
                  <img src={`http://localhost:7777/uploads/top-brand-product/${img}`} alt="" className="h-[300px] w-[300px]" title={items.ProductDesctiption}/>
                
               </div>
             )
         })}
        
       
      </Slider>
    </div>
  );
}


