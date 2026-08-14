import React, { useContext } from 'react'
import { AuthContext } from './context/AuthContext'

const DashboardNavbar = ({onMenuClick}) => {
    const {user,Logout} = useContext(AuthContext)
  return (
    <nav className='w-full bg-amber-100 rounded-xl backdrop-blur-md shadow-sm border-b border-gray-200 px-4 md:px-6 py-3'>
        <div className="flex item-center justify-between">
            {/* Left side */}
            <div className="flex items-center gap-3">
                <button onClick={onMenuClick} className="md:hidden text-2xl text-gray-700 active:scale-95 transition">
                    <i className='bi bi-list'></i>
                </button>
                {/* brand */}
                <div className="flex items-center gap-2">
                    <p className="text-3xl md:text-xl font-bold dash-header">
                        Bakery
                    </p>
                </div>
            </div>
            <div className="flex items-center gap-3 md:gap-4">
                {/* user card hidden on small devices */}
                <div className="hidden sm:flex items-center gap-2 bg-gray-100 px-3 py-1.5 rounded-full">
                    <div className="w-7 h-7 rounded-full bg-amber-500 text-white flex items-center justify-center text-sm font-bold">
                        {user?.username?.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex flex-col loading-tight">
                        <span className="text-sm font-semibold text-gray-800">
                            {user?.username}
                        </span>

                        <span>
                            {user?.role}
                        </span>
                    </div>
                </div>
                {/* Logout */}
                <button onClick={Logout} className='px-3 md:px-4 py-1.5 text-sm rounded-lg border hover:bg-yellow-100active:scale-95'>Logout</button>
            </div>
        </div>
    </nav>
  )
}

export default DashboardNavbar