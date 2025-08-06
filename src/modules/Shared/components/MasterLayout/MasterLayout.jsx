import React from 'react'
import Sidebar from '../Sidebar/Sidebar'
import Navbar from '../Navbar/Navbar'
import Header from '../Header/Header'
import { Outlet } from 'react-router-dom'
export default function MasterLayout({ logout }) {
  return (
    <>
    <div className="d-flex">
      <div className="w-25 bg-danger">
        <Sidebar logout={logout} />
      </div>
      <div className='bg-warning w-100'>
        <Navbar/>
        <Header/>
        <Outlet />
      </div>
    </div>
    </>
  )
}
