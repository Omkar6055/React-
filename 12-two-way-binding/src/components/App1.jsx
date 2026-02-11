import React, { useState } from 'react'

const App1 = () => {

    const [title, settitle] = useState('')
    
    const sumbithandler = (e)=>{
        e.preventDefault()
        console.log("Form Submitted by", title)
        settitle('')
    }

    return (
        <div className='m-10'>
            <form onSubmit={(e)=>{
                sumbithandler(e)
            }}>
                <input 
                    type='text'
                    placeholder='Enter your name'
                    value={title}
                    onChange={(e)=>{settitle(e.target.value)}}
                />
                <button>Submit</button>
            </form>
        </div>
    )
}

export default App1
