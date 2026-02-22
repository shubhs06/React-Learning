import React from "react";
import 'remixicon/fonts/remixicon.css'

const Cards = ({ user }) => {
  console.log(user)
  return (
    <div className="flex shrink-0 relative bg-white rounded-full shadow-md h-full w-80">
      <img
        className="h-full w-full relative object-cover rounded-2xl
         mb-4"
        src={user.img}
        alt=""
      />
      <div className="absolute inset-0 bg-opacity-50 text-white p-4 rounded-lg flex flex-col justify-end">
        <h2 className="absolute top-4 left-4 w-12 text-2xl font-bold mb-2 rounded-full bg-amber-100 p-2 text-center text-amber-500">
          {user.id + 1}
        </h2>
        <h2 className="text-xl font-semibold text-gray-800">{user.title}</h2>
        <p className="text-gray-600 mt-2">{user.content}</p>
        <div className="flex-row items-center justify-center mt-4">
          <button className="mt-4 bg-amber-500 hover:bg-amber-600 text-white py-2 px-4 rounded-full">
            {user.status}
          </button>
          <span className="ml-2"><i className="ri-arrow-right-line w-12 h-12 bg-amber-500 hover:bg-amber-600 rounded-full"></i></span>
        </div>
      </div>
    </div>
  );
};

export default Cards;
