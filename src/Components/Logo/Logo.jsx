import React from 'react'
import icon from "../../assets/logo.png"
export default function Logo() {
  return (
    <div className='flex items-end'>
        <img src={icon} alt="" />
        <h3 className='text-3xl font-bold -ml-4'>ZapShift</h3>
    </div>
  )
}
