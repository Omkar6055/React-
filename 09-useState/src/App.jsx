import React, { useState } from 'react'

const App = () => {

  const [num, setnum] = useState(0);

  const increaseNum = ()=> setnum(num+1);
  const decreaseNum = ()=> setnum(num-1);
  const jump5Num = ()=> setnum(num+5);
   const resetNum = ()=> setnum(0);


  return (
    <div>
      <h1 className="bg-[#777777] w-fit text-[100px] py-[10px] px-[70px] rounded-[5px] m-[20px] rounded-2xl" >{num}</h1>
      <button className="py-2.5 px-[20px] m-[20px] bg-amber-500 rounded-2xl" onClick={increaseNum}>Increase +</button>
      <button className="py-2.5 px-5 m-5 bg-amber-500 rounded-2xl" onClick={decreaseNum}>Decrease -</button>
      <button className="py-[10px] px-[20px] m-[20px] bg-amber-500 rounded-2xl" onClick={jump5Num}>Jump by 5</button>
      <button className="py-[10px] px-[20px] m-[20px] bg-amber-500 rounded-2xl" onClick={resetNum}>Reset</button>
    </div>
  )
}

export default App

