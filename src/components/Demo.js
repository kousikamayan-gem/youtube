import React, { useMemo, useState } from 'react'
import { findPrime } from '../utils/helper';

const Demo = () => {
    const [isDark, setIsDark] = useState(false);
    const [num, setNum] = useState(0);
    const prime = useMemo(() => {
        const result = findPrime(num);
        console.log("Calculating prime...");
        return result
    }, [num])
  return (
    <div>
        <div className={`w-[300px] h-[400px] border border-black flex flex-col align-middle gap-10 ${isDark ? "bg-black text-white" : "bg-white text-black"}`} >
        
            <button className='bg-green-300 px-3 py-2 mx-5' onClick={() => setIsDark(!isDark)}>Toggle</button>
     
        <div className='mx-5'>
            <input className='text-black border border-black' type='number' onChange={(e)=> setNum(Number(e.target.value))}/>
            <p>Prime Number is {prime}</p>
        </div>
        </div>
        
    </div>
  )
}

export default Demo