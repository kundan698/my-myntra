'use client'
import axios from "axios";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import Slider from "react-slick";

export default function DailyUseData() {
  var settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 5,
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
  const [getUseData,setUseData] = useState([])
  const [getPath,setPath] = useState(``)
  let DailyUseData = function(){
      axios.get(`http://localhost:7777/website/daily-use-product/find-daily-use-product`)
      .then((ress)=>{
         return ress.data
      })
      .then((finalRess)=>{
         if(finalRess.status==1){
             setUseData(finalRess.data)
             setPath(finalRess.path)
         }
      })
  }
  useEffect(()=>{
     DailyUseData()
  },[])
  return (
    <div className="slider-container">
      <Slider {...settings}>

        {getUseData.map((items,index)=>{
               return(
                  <div key={index}>
                   <div>
                    <Link href={`/daily-use-product/${items.slug}`}>
                      <img src={getPath+items.CategoryImage} alt=""  className="h-[250px] w-[220px]"/>
                    </Link>
                   </div>
                  </div>
               )
        })}
       
        
      </Slider>
    </div>
  );
}



