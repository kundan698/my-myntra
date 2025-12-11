'use client'
import Link from "next/link";
import React from "react";
import Slider from "react-slick";
import 'animate.css';

export default function DailyUseProductSlider({items}) {
  var settings = {
    dots: false,
    infinite: true,
    autoplay:true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    initialSlide: 0,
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
  return (
    <div className="slider-container">
      <Slider {...settings}>
        {items.ProductGallery.map((item,index)=>{
             return(
                <>
                 <div key={index}>

          <div className="animate__animated animate__fadeIn">
             <Link href={`/daily-use-product-details/${items._id}`}>
               <img src={`http://localhost:7777/uploads/daily-use-product/${item}`} alt="" className="w-[300px] h-[300px] animate__animated animate__fadeIn" />
             </Link>
          </div>
        </div>
                </>
             )
        })}
        
        
      </Slider>
    </div>
  );
}


