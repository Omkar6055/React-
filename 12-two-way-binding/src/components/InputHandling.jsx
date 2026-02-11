import React, { useState } from 'react'

const InputHandling = () => {

    const [text, settext] = useState("")

  return (
    <div  className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-100 to-purple-200">
        <div className="bg-white p-8 rounded-2xl shadow-lg flex flex-col items-center gap-6 w-80">
        <input 
        type='text'
        placeholder='Enter some text'
        value={text}
        
        onChange={(e)=>settext(e.target.value)}
        className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg 
                     focus:outline-none focus:border-blue-500 focus:ring-2 
                     focus:ring-blue-200 transition"
        >
        </input>
        <p className="text-lg font-semibold text-gray-700">User Enter : {text}</p>
        </div>
    </div>
  )
}

export default InputHandling
