import React, { use, useEffect, useState } from 'react'

import {Autoplay, EffectCoverflow, Pagination } from 'swiper/modules';

import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import { Swiper, SwiperSlide } from 'swiper/react';
import ReviewCard from '../../../Components/Card/ReviewCard';
export default function Reviews({reviewData}) {
    const [loading, setLoading]=useState(true);
    reviewData=use(reviewData);
    const [getreviewData, setReviewData]=useState(null);
    useEffect(()=>{
        setLoading(true);
        console.log("loading...")
        if(reviewData!=null){
            setLoading(false);
            setReviewData(reviewData);
        }
    },[reviewData])
    // useEffect(()=>{
    //     setLoading(true);
    //     const fetchData=async()=>{
    //        // setReviewData(await fetch("/reviews.json").then(res=>res.json()).then(data=>data));
    //        setReviewData(use(getreviewData));
    //         setLoading(false);
    //     }
    //     fetchData()
    // },[])
    console.log(getreviewData);
    if(loading)return <div>loading...</div>
  return (
    <div className='my-24'>
        <div className='text-center mb-24'>
                <h1 className='text-2xl'>Review</h1>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Magnam voluptatum labore dolore perferendis earum, hic quae tempore velit quasi consequuntur illum, quas quidem eos, officiis doloribus architecto excepturi quaerat facere!</p>
        </div>
         <Swiper
        effect={'coverflow'}
        grabCursor={true}
        centeredSlides={true}
        slidesPerView={3}
        coverflowEffect={{
          rotate: 50,
          stretch: 0,
          depth: 100,
          modifier: 1,
          slideShadows: true,
          
        }}
        loop={true}
        autoplay={{
            delay:2500,
            disableOnInteraction:false
        }}
        Pagination={true}
        modules={[Autoplay,EffectCoverflow, Pagination]}
        
      >
        {reviewData.map((review,index)=>
            {return<SwiperSlide >
          <ReviewCard reviewData={review}></ReviewCard>
        </SwiperSlide>})}
       
      </Swiper>
    </div>
  )
}
