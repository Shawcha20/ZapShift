import React from 'react'
import Icon from "../../../assets/service.png"
import OurServicesCard from '../../../Components/Card/OurServicesCard'
export default function OurServices() {
    const data=[
        {
            imageUrl:Icon,
            title: "Express and Standard delivery",
            description: "we deliver percel withing 24-72 hours in Dhaka Chittagong sylhet , khulna and rajshahi",
            bg:false
        },
        {
            imageUrl:Icon,
            title: "Express and Standard delivery",
            description: "we deliver percel withing 24-72 hours in Dhaka Chittagong sylhet , khulna and rajshahi",
            bg:true
        },
        {
            imageUrl:Icon,
            title: "Express and Standard delivery",
            description: "we deliver percel withing 24-72 hours in Dhaka Chittagong sylhet , khulna and rajshahi",
            bg:false
        },
        {
            imageUrl:Icon,
            title: "Express and Standard delivery",
            description: "we deliver percel withing 24-72 hours in Dhaka Chittagong sylhet , khulna and rajshahi",
            bg:false
        },
        {
            imageUrl:Icon,
            title: "Express and Standard delivery",
            description: "we deliver percel withing 24-72 hours in Dhaka Chittagong sylhet , khulna and rajshahi",
            bg:false
        },
        {
            imageUrl:Icon,
            title: "Express and Standard delivery",
            description: "we deliver percel withing 24-72 hours in Dhaka Chittagong sylhet , khulna and rajshahi",
            bg:false
        },
       
    ]
  return (
    <div className='bg-secondary w-full flex flex-col justify-center text-center rounded-2xl py-5 px-5'>
        <div className='text-white py-4 my-10'>
            <h1 className='text-2xl font-bold'>Our Services</h1>
            <p>Enjoy fast, reliable parcel delivery with real-time tracking and zero hassle. From personal packeages to business shipments - we deliuver on time , every time.</p>
        </div>
        <div className='grid justify-items-center lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-4 '>
            {
                data.map((service,index)=>{
                    return <OurServicesCard key={index} imageUrl={service.imageUrl} heading={service.title} des={service.description} bg={service.bg}></OurServicesCard>
                })
            }
        </div>
    </div>
  )
}
