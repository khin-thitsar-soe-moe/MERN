import React from 'react'
import { Outlet , Link } from 'react-router-dom'
export default function App() {
  return (
    <>
      <nav className='bg-green-800 p-4'>
        <div className='flex items-center justify-between'>
          <div className='text-white text-2xl font-semibold px-5'>
            <Link to='/' className='text-yellow-50'>CodeLab|Media World</Link>
          </div>
          <div className='space-x-6'>
            <Link to='/' className=' text-yellow-50 hover:text-yellow-100' >Home</Link>
            <Link to='/about' className=' text-yellow-50 hover:text-yellow-100' >About</Link>
            <Link to='/contact' className=' text-yellow-50 hover:text-yellow-100' >Contact</Link>
            <Link to='/create' className=' text-yellow-50 hover:text-yellow-100' >Creat News</Link>
          </div>
        </div>
      </nav>
      <div className='p-5 h-screen'>
        <Outlet/>
      </div>
    </>
  )
}
