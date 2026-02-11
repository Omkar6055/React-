import React, { useState } from 'react'

const SignUp = () => {
  const [email, setemail] = useState("")
  const [password, setpassword] = useState("")

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-100 to-purple-200">
      
      <div className="bg-white p-8 rounded-2xl shadow-lg flex flex-col gap-5 w-80">
        
        <h2 className="text-2xl font-bold text-center text-gray-800">Sign Up</h2>

        <input 
          type="text"
          placeholder="Email"
          value={email}
          onChange={(e) => setemail(e.target.value)}
          className="px-4 py-2 border-2 border-gray-300 rounded-lg 
                     focus:outline-none focus:border-blue-500 focus:ring-2 
                     focus:ring-blue-200 transition"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setpassword(e.target.value)}
          className="px-4 py-2 border-2 border-gray-300 rounded-lg 
                     focus:outline-none focus:border-blue-500 focus:ring-2 
                     focus:ring-blue-200 transition"
        />

        <div className="text-sm text-gray-700">
          <h3><span className="font-semibold">Email:</span> {email}</h3>
          <h3><span className="font-semibold">Password:</span> {password}</h3>
        </div>

      </div>
    </div>
  )
}

export default SignUp
