
import React from 'react'
import { useState } from 'react'
import'./CounterState.css'

const Counter = () => {
    const[count,setCount]=  useState(0)

    const add=()=>{
        setCount(count +1)
    }


    const reset=()=>{
      setCount(0)
    }

    const minus=()=>{
        setCount(count -1)
    }

  return (
    <div>
        <h1>Count:{count}</h1>
     <button onClick={add}> +</button>
     <button onClick={reset}> Reset</button>
     <button onClick={minus}>-</button>
        </div>

  )
}

export default Counter