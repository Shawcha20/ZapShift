import React from 'react'
import {FaQuoteLeft} from 'react-icons/fa'
export default function ReviewCard({reviewData}) {
    const {userName, review,userPhotoURL}=reviewData
  return (
<div className='rounded-xl p-6 bg-white shadow-md'>
    <FaQuoteLeft className="text-primary text-2xl mb-4 opacity-70"></FaQuoteLeft>
    <p className='text-gray-600 leading-relaxed mb-4'>
    {review}
    </p>
    <div className='border-t border-dashed border-gray-300 my-4'></div>
    <div className='flex items-center gap-4'>
        <div className='w-10 h-10 rounded-full bg-primary'>
        </div>
        <div>
            <h3 className='font-semibold text-lg'>{userName}</h3>
            <p className='text-sm text-gray-300'></p>
        </div>
    </div>
</div>
  )
}
