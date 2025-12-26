import React from 'react'
import "react-responsive-carousel/lib/styles/carousel.min.css"; 
import {Carousel} from "react-responsive-carousel"
import BannerImage1 from "../../../assets/banner/banner1.png";
import BannerImage2 from "../../../assets/banner/banner2.png";
import BannerImage3 from "../../../assets/banner/banner3.png";
export default function Banner() {
  return (
    
        <Carousel 
        autoPlay={true}
        infiniteLoop={true}
        interval={5000}
        >
              <div>
                <img src={BannerImage1} alt="" />
                <p className='legend'>Legend 1</p>
              </div>
              <div>
                <img src={BannerImage2} alt="" />
                <p className='legend'>Legend 1</p>
              </div>
              <div>
                <img src={BannerImage3} alt="" />
                <p className='legend'>Legend 1</p>
              </div>
        </Carousel>
   
  )
}
