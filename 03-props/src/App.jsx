import React from 'react'
import Cards from './components/Cards'

const App = () => {
  return (
    <div className='parent'>
      <Cards user= 'Omkar Kshirsagar' img='https://images.unsplash.com/photo-1769521140471-6e63a7738044?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw2MXx8fGVufDB8fHx8fA%3D%3D' />
      <Cards user= 'Rahul Patil' img='https://images.unsplash.com/photo-1769226146862-6f0b1dcaddd7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw3Nnx8fGVufDB8fHx8fA%3D%3D'/>
      <Cards user= 'Jay' img = 'https://images.unsplash.com/photo-1769465102293-41eac9bae23c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw4Mnx8fGVufDB8fHx8fA%3D%3D'/>
      <Cards user= 'Rudra Sha' img = 'https://images.unsplash.com/photo-1769117438355-a418184cddcf?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxMDd8fHxlbnwwfHx8fHw%3D'/>

    </div>
  )
}

export default App
