import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'

// there needs to be three things in layout, that is navbar, content (outlet), footer
const Layout = () => {
  return (
    <div className='flex flex-col min-h-screen bg-gray-50'>
        <Navbar/>
        <div className='flex-1'>
            <Outlet />
        </div>
        <Footer/>
    </div>
  )
}

export default Layout