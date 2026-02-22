import React from 'react'

const Navbar = () => {
  return (
    <div className='flex justify-between items-center p-4 bg-gray-200'>
        <h4 className='bg-black text-white p-2 rounded'>Target Audience</h4>
        <button className='bg-blue-500 text-white px-4 py-2 rounded'>Digital Banking Platform</button>
    </div>
  )
}

export default Navbar