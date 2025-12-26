import React from 'react'
import Logo from '../Components/Logo/Logo'
import { Outlet } from 'react-router'

export default function AuthLayout() {
  return (
    <div><Logo></Logo>
        <div>
            <div>
                <Outlet></Outlet>
            </div>
        </div>
    </div>
  )
}
