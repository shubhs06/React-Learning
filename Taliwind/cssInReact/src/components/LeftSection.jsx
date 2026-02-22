import React from 'react'

const LeftSection = () => {
  return (
    <div className="w-1/3 bg-blue-100 p-4 rounded-lg shadow-md">
      <h1 className="text-5xl text-size-lg font-bold text-blue-800 p-4">Prospective <br /> customers <br /> segmentation</h1>
      <p className='text-sm text-gray-600 p-4 text-shadow-2xs'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Itaque reiciendis facere sapiente, officia numquam impedit, dolorem maxime eos odit vitae velit neque quo, nemo blanditiis ea. Sapiente fugit nulla reprehenderit?</p>
      <button className="m-4 mt-4 bg-blue-500 text-white px-4 py-2 rounded flex items-center hover:bg-blue-600 transition-colors">
        <span className="mr-2">View Details</span>
      </button>
    </div>
  )
}

export default LeftSection