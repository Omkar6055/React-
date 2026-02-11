import React, { useState } from 'react' 

const App = () => {


  const [title, settitle] = useState('')
  const [detail, setdetail] = useState('')
  const [task, settask] = useState([])

  // fun
  const sumbitHandler = (e)=>{
    e.preventDefault()
    
    const copyTask = [...task];
    copyTask.push({title,detail})

    settask(copyTask)
    
    settitle('')
    setdetail('')
  }

  return (
    <div className='h-screen lg:flex bg-black text-white  '>
      <form onSubmit={(e)=>{sumbitHandler(e)
      }} 
      className='flex gap-4 lg:w-1/2 items-start flex-col p-10'>
        <h1 className='text-4xl  font-bold'>Add Notes</h1>
       
          <input 
        type='text' 
        placeholder='Enter Text'
        className='px-5 py-2 w-full font-medium border-2 oultline-none rounded'
        value ={title}
        onChange={(e)=>settitle(e.target.value)}
        />

        <textarea
         type="text"
         placeholder='Write here'
        className='px-5 py-2 w-full font-medium border-2 oultline-none rounded'
        value={detail}
        onChange={(e)=>setdetail(e.target.value)}
        />

        <button className='bg-blue-400 text-black active:scale-95 active:bg-blue-600 px-5 py-2 w-full font-medium border-2 oultline-none rounded'>Add Note</button>
      </form>

      <div className=" lg:w-1/2  lg:border-l-2 p-10">
      <h1 className='text-4xl font-bold'>Recent Notes</h1>
      <div className='flex flex-wrap gap-5 items-start justify-start m-5 h-full overflow-auto'>
          {task.map((elem, idx)=>{
            return <div key={idx} className="h-52 w-40 rounded-2xl p-4 
           bg-amber-200">
              <h3 className='leading-tight text-xl text-black  font-bold'>{elem.title}</h3>
              <p className='mt-4 leading-tight font-medium text-gray-700'>{elem.detail}</p>
            </div>
          })}
        </div>
        
      </div>
      
      
      
      </div>
  
  )
}

export default App
