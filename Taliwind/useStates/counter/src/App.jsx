import React, { useState } from 'react'

const App = () => {

  const [count, setCount] = useState(1)

  const increment = () => { setCount(count + 1) }
  const decrement = () => { setCount(count - 1) }
  const incrementByTwo = () => { setCount(prev => prev + 1)
    setCount(prev => prev + 1)
   }
  const decrementByTwo = () => { setCount(prev => prev - 2) }


  return (
    <>
      <h1 className="text-3xl font-bold">Counter App</h1>
      <div className="h-50 w-50 bg-orange-200 rounded-full flex items-center justify-center mt-4">
        <h2 className="text-6xl font-bold ">
          {count}
        </h2>

      </div>
      <br />
      <button onClick={increment} className="bg-blue-500 text-white px-4 py-2 rounded-md ml-4">Increment</button>
        <button onClick={decrement} className="bg-blue-500 text-white px-4 py-2 rounded-md ml-4">Decrement</button>
        <button onClick={incrementByTwo} className="bg-green-500 text-white px-4 py-2 rounded-md ml-4">Increment by 2</button>
        <button onClick={decrementByTwo} className="bg-green-500 text-white px-4 py-2 rounded-md ml-4">Decrement by 2</button>
    </>
  )
}

export default App
