import React from 'react'
import { lectures } from '../data/lecture'

const Colors = () => {
  return (
    <div className=' flex gap-5  W-full mt-4  px- py-7 '>
      <div className='grid grid-cols-2 grid-row-3 gap-x-6 bg-white rounded-xl px-5 py-4'>
        {lectures.map((lecture,id)=>(
         <div className='flex items-center gap-1'>
          <div className={`h-3 w-3 ${lecture.color}`}/>
          <div className='flex items-center gap-1'>
          <h1 className='font-bold'>{lecture.course}</h1>-
          <p className='text-xs '>{lecture.title}</p>  
          </div>

         </div>
        ))}
      </div>
       
      <div className='bg-white px-4 py-4 rounded-xl'>
         <h1 className='font-bold text-[20px]'>Venue codes</h1>
         <ul>
          <li className='text-sm font-bold'>LT2: <span className='text-xs font-semibold'>Lecture Theartre 2</span> </li>
          <li className='text-sm font-bold'>LT3: <span className='text-xs font-semibold'>Lecture Theartre 3</span> </li>
          <li className='text-sm font-bold'>LT4: <span className='text-xs font-semibold'>Lecture Theatre 5</span></li>
         </ul>
      </div>
      
      
    </div>
  )
}

export default Colors
