import React, {useState} from 'react'
function Increment() {
    const[count,setcount]=useState(0);
  return (
    <div>
        <p>Count: {count}</p>
        <button onClick={()=>setcount(count+1)}>👍Increment</button>
        <button onClick={()=>setcount(count-1)}>👎Decrement</button>
        <button onClick={()=>setcount(count-count)}>Reset</button>
      
    </div>
  )
}

export default Increment