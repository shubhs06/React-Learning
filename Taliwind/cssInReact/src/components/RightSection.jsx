import React from 'react'
import Cards from './Cards'

const RightSection = ({ users }) => {
  return (
    <div className="flex flex-row gap-10 w-2/3 overflow-x-auto  bg-green-100 p-4 rounded-lg shadow-md ">
      {users.map((user , index) => (
        <Cards key={index} user={user} id={index}/>
      ))}
    </div>
  )
}

export default RightSection