import React from 'react'
import { Link } from 'react-router-dom'

export const Navbar = () => {
  return (
    <div className="bg-blue-600 p-8 flex h-20 gap-4 justify-between items-center text-white text-xl">
        <h1 className='font-bold text-4xl'>Navbar</h1>
        <div className="flex gap-8">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        </div>
    </div>
  )
}
