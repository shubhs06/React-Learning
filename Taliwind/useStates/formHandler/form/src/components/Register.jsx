import React from 'react'
import { useState } from 'react';

export const Register = () => {
      const [title, setTitle] = useState("");
  const [title2, setTitle2] = useState("");
  const [title3, setTitle3] = useState("");
  const [title4, setTitle4] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    alert("Form submitted");
  };
  return (
    <>
    <div className="formContainer h-3/2 w-1/2 flex flex-col items-center justify-center  bg-gray-600">
      <img className="w-32 h-32 mb-4" src="https://img.freepik.com/free-vector/figure-folded-logo_1043-97.jpg" alt="Logo" />
      <form
        className="bg-gray-200 p-4 rounded-lg shadow-md w-96 mx-auto mt-10"
        onSubmit={(e) => {
          submitHandler(e);
        }}
        >
        <input
          className="border border-gray-300 p-2 rounded mb-4 w-full"
          type="text"
          placeholder="Enter your name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          />
        <input
          className="border border-gray-300 p-2 rounded mb-4 w-full"
          type="email"
          placeholder="Enter your email"
          value={title2}
          onChange={(e) => setTitle2(e.target.value)}
        />
        <input
          className="border border-gray-300 p-2 rounded mb-4 w-full"
          type="number"
          placeholder="Enter your phone number"
          value={title3}
          onChange={(e) => setTitle3(e.target.value)}
        />
        <input
          type="password"
          placeholder="Enter your password"
          value={title4}
          onChange={(e) => setTitle4(e.target.value)}
        />
        <br /> <br />
        <button
        type="submit" className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600">Submit</button>
      </form>
      </div>
    </>
  )
}
