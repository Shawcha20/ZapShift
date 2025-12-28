import React from 'react'
import Logo from '../Components/Logo/Logo'
import { Outlet } from 'react-router'
import AuthImage from "../assets/authImage.png"
export default function AuthLayout() {
  return (
    <div><Logo></Logo>
        <div className='flex '>
            <div className='flex-1'>
                <Outlet></Outlet>
            </div>
            <div className='flex-1'>
              <img src={AuthImage} alt="" />
            </div>
        </div>
    </div>
  )
}
