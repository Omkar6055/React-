import React from 'react'

const App = () => {
  
  const onClick = (e)=>{
    e.preventDefault()
    console.log("Form Submitted...")
  }

  return (

    <div onSubmit={(e)=>{
        onClick(e)
    }}>
      <form>
        <input type='text' placeholder='Enter your name'></input>
        <button>Submit</button>



      </form>
    </div>
  )
}

export default App
