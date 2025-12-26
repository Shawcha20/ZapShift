import React from 'react'
import { Outlet } from 'react-router'
import Footer from '../Pages/Shared/Footer/Footer'
import Navbar from '../Pages/Shared/Navbar/Navbar'

export default function RootLayout() {
  return (
    <div className='max-w-7xl mx-auto bg-base-100'>
        <Navbar></Navbar>
        <Outlet></Outlet>
        <Footer></Footer>
    </div>
  )
}
