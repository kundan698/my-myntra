'use client'
import axios from "axios";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import Slider from "react-slick";

export default function HomeSlider() {
   var settings = {
      dots: true,
      infinite: true,
      speed: 500,
      slidesToShow: 5,
      slidesToScroll: 5,
      autoplay: true
   };

   const [getData, setData] = useState([])
   const [getPath, setPath] = useState(``)
   let TopBrandData = () => {
      axios.get(`http://localhost:7777/website/top-brand-category/view-top-brand`)
         .then((ress) => {
            return ress.data
         })
         .then((finalRess) => {
            if (finalRess.status == 1) {
               setData(finalRess.data)
               setPath(finalRess.path)
            }
         })
   }
   useEffect(() => {
      TopBrandData()

   }, [])
   return (
      <Slider {...settings}>

        

           {getData.map((items, index) => {
               return (
                
                     <Link key={index} href={`/top-brand-product/${items.slug}`}>
                        <div className="px-3 mt-4">
                           <img src={getPath+items.CategoryImage} alt="" className='' />
                        </div>
                     </Link>
                 
               )
            })}
           

            


      </Slider>
   );
}