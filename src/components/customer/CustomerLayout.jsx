import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'

const CustomerLayout = () => {
    const [isOpen,setIsOpen] = useState(false)
  return (
    <div className='flex flex-col overflow-hidden bg-gray-100'>
      {/* Navbar */}
      
        <Navbar onMenuClick={()=>setIsOpen(true)} />
      
      {/* Main Area */}
      <div className="flex flex-col flex-1 h-full">
        <main className='flex-1 overflow-y-auto p-4 md:p-6'>
            <Outlet/>
        </main>
      </div>
    </div>
  )
}

export default CustomerLayout
