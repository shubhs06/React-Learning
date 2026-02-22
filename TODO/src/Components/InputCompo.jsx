import React from 'react'

export const InputCompo = ({ submitHandler, state, eventHandler }) => {
  return (
    <div className="bg-gray-900 p-6 rounded-md w-full max-w-md ">
          <form onSubmit={submitHandler} className="flex flex-col gap-4 items-center">
            <input
              type="text"
              placeholder="Enter your Task"
              className="border border-gray-300 w-full rounded-md p-2 m-2"
              value={state}
              onChange={eventHandler}
            />
            <button
              type="submit"
              className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition-colors active:scale-95"
            >
              Add Task
            </button>
          </form>
        </div>
  )
}
