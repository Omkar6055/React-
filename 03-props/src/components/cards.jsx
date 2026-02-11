import React from 'react'

const Cards = (props) => {
  return (
    <div>
      <div className='card'>
        <img src={props.img} alt='img'></img>
      <h1>{props.user}</h1>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero, beatae.</p>
      <button>View Profile </button>
    </div>
    </div>
  )
}

export default Cards



