import React, { useState } from 'react'

const App = () => {

  const [num, setnum] = useState(['omkar','rohit']); // Array
  const [obj, setobj] = useState({user:'Sahil', age:21}) // obj

  // fun : 
  const btnClick = ()=>{
  const newNum = [...num];
  newNum[0] = 'Sarthak';
  newNum[1] = 'Arjun';
  newNum.push('sai')
   setnum(newNum);
  }

  const btnClick1 = ()=> {
   setobj(prev=>({...prev, age:17})) // method 2nd 
  }


  return (
    <div>
      <h1>{num[0]}, {num[1]},{num[2]}</h1>
      <button onClick={btnClick}>Click</button>

      <div>
      <h1>{obj.user}, {obj.age}</h1>
      <button onClick={btnClick1}>Click</button>
    </div>
    </div>

    
  )
}

export default App
