import React from 'react'
import Banner from '../Banner/Banner'
import HowItWorks from '../HowItWorks/HowItWorks'
import OurServices from '../OurServices/OurServices'
import Brands from '../Brands/Brands'
import Reviews from '../Reviews/Reviews'

const reivewData=fetch("/reviews.json").then(res=>res.json());

export default function Home() {
  return (
    <div>
      <Banner></Banner>
      <HowItWorks></HowItWorks>
      <OurServices></OurServices>
      <Brands></Brands>
      <Reviews reviewData={reivewData}></Reviews>
    </div>
  )
}
