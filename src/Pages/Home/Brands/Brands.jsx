import React, { useRef } from 'react'
import 'swiper/css'
import {Swiper, SwiperSlide} from 'swiper/react'
import amazon from "../../../assets/brands/amazon.png"
import casio from "../../../assets/brands/casio.png"
import moonstar from "../../../assets/brands/moonstar.png"
import randstad from "../../../assets/brands/randstad.png"
import star from "../../../assets/brands/start.png"
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';


import { Autoplay, Pagination, Navigation } from 'swiper/modules';
export default function Brands() {
    const brands=[amazon, casio, moonstar, randstad, star]

  return (
    <Swiper 
        slidesPerView={4}
         spaceBetween={30}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}  
        modules={[Autoplay, Pagination, Navigation]}
        className='my-10'
        loop={true}
    >
        {
            brands.map((brand,index)=>{
                return <SwiperSlide key={index}><img src={brand} alt="" /></SwiperSlide>
            })
        }
    </Swiper>
  )
}
{/* <Swiper
  slidesPerView={4}
  spaceBetween={30}
  autoplay={{
    delay: 2500,
    disableOnInteraction: false,
  }}
  loop={true}
  modules={[Autoplay]}
  className="my-10"
>
  {brands.map((brand, index) => (
    <SwiperSlide key={index}>
      <img src={brand} alt="" />
    </SwiperSlide>
  ))}
</Swiper> */}
