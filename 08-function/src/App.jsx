import React from 'react'

const App = () => {

  // function onClicked (){
  // console.log('Button is clicked');
  // }
 
  const value = (val)=>{
    console.log(val)
  }

  const userClicked = ()=>{
    console.log('User is Clicking ')
  }

  return (
    <div >
      
      <button  onClick={(elem)=>{
        userClicked(elem)
      }}>Clicl Here</button>


      <input onChange={(elem)=>{
          value(elem.target.value)
      }} type='tex' placeholder='Enter your name'/>



    {/* <button className='bg-amber-400 m-4 rounded-2xl' onClick={ ()=> {
      console.log('Button Clicked');
      
    }} >Click here</button> */}
    
    </div>
  )
}

export default App
