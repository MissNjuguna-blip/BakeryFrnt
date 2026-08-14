import React, { useState } from 'react'
import SideBar from './SideBar'
import { Outlet } from 'react-router-dom'
import DashboardNavbar from '../DashboardNavbar'


const DelivererLayout = () => {
    const [isOpen,setIsOpen] = useState(false)
  return (
    <div className='flex h-screen overflow-hidden bg-gray-100'>
       {/* Sidebar */}
        <SideBar isOpen = {isOpen} setIsOpen = {setIsOpen}/>
        {/* Main Area */}
       <div className="flex flex-col flex-1 h-full">
          <DashboardNavbar onMenuClick={()=>setIsOpen(true)}/>
          <main className='flex-1 overflow-y-auto p-4 md:p-6'>
            <Outlet/>
          </main>
        </div>
    </div>
  )
}

export default DelivererLayout