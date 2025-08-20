import React, { useState } from 'react'
import './Counter.css'
const counter = () => {
    const [count,setCount]= useState(0)
  return (
    <div className='counter'>
      <p id='para'>You Have Clicked {count} Times</p>
      <button id='btn' onClick={()=>{setCount(count+1)}}>Click Me</button>
    </div>
  )
}

export default counter
