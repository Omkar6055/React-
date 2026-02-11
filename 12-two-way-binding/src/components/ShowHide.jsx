import React, { useState } from 'react'

const ShowHide = () => {

    const [show1, setshow] = useState(true)

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 gap-6">
      <button onClick={()=>setshow(!show1)}  
      className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow-md 
                   hover:bg-blue-700 transition duration-300"
      > 
        {show1 ? "Hide":"Show"}</button>
    
    {show1 && 
        <h1>
          Hello User
        </h1> }
    </div> 
  )
}

export default ShowHide
