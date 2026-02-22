import React from 'react'


export const TodoListComp = ({ tasks, deleteTask }) => {

  return (
    <div className="mt-4">
      {tasks.length > 0 ? (
        <ul>
          {tasks.map((task, index) => (
            <li
              key={index}
              className="bg-gray-800 p-4 rounded-md mb-2 flex gap-20 justify-between items-center"
            >
              <span>{task}</span>
              <button
                type="button"
                className="bg-red-500 text-white px-2 py-1 rounded-md hover:bg-red-600 transition-colors active:scale-95"
                onClick={() => deleteTask(index)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-500">No tasks added yet.</p>
      )}
    </div>
  )
}
