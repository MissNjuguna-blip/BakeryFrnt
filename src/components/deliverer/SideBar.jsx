import React from 'react'
import { NavLink } from 'react-router-dom'

const SideBar = ({isOpen,setIsOpen}) => {
    const linkClass = ({isActive}) =>
        `flex items-center gap-3 px-4 py-3 rounded-lg transition ${
            isActive?"active-sidebar text-white shadow-md":"hover:bg-white/10"
        }`
  return (
    <>
     {isOpen && (
            <div onClick={()=>setIsOpen(false)} className='fixed inset-0 bg-black/50 md:hidden z-40'></div>
        )}

        <aside
  className={`bg-sidebar fixed md:static z-50 top-0 left-0 h-full w-64 text-white transform transition-transform duration-300 ${
    isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
  }`}>
    <div className="p-5">
                <h2 className="text-2xl font-bold mb-8">Maziwa Sync</h2>
                <nav className="space-y-2">
                    <NavLink to={"/deliverer-dashboard"} end className={linkClass}>
                        <i className='bi bi-speedometer'></i>
                        Dashboard
                    </NavLink>
                    
                    <NavLink to={"/deliverer-dashboard/collect-orders"} end className={linkClass}>
                        <i className='bi bi-list-check'></i>
                        Collect Orders
                    </NavLink>
                </nav>
            </div>
  </aside>

    </>
  )
}

export default SideBar