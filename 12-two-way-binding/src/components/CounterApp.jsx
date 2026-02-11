import React, { useState } from 'react'

const CounterApp = () => {

    const [num, setnum] = useState(0)

    // fun
    const Add = ()=>{setnum(num+1)}

    const Sub = ()=>{setnum(num-1)}

    const clearAll = ()=>{setnum(0)}


  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-100 to-purple-200">
        <div className="bg-white p-8 rounded-2xl shadow-lg flex flex-col items-center gap-6 w-72">
        <h1 className="w-16 h-16 bg-amber-500 text-white text-3xl font-bold flex items-center justify-center rounded-full shadow-md">{num}</h1>
        <div className="flex gap-4">
        <button  onClick={Add} className="px-5 py-2 bg-green-600 text-white font-semibold rounded-lg 
                       hover:bg-green-700 transition">Add</button>
        <button onClick={Sub}className="px-5 py-2 bg-green-600 text-white font-semibold rounded-lg 
                       hover:bg-green-700 transition">Sub</button>
        <button onClick={clearAll}className="px-5 py-2 bg-green-600 text-white font-semibold rounded-lg 
                       hover:bg-green-700 transition">Clear all</button> 
        </div>
        </div>
    </div>
  )
}

export default CounterApp
