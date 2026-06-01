import React from 'react'
import {FaClock, FaLocationDot, FaUser} from 'react-icons/fa6'

const NextLecture = ({nextLecture}) => {
   
  return (
    <div className=' bg-gradient-to-r from-blue-400 to-purple-500 shadow-xl w-65  h-70 rounded-xl p-5'>
      <div className='flex justify-between'>
        <p className='flex items-center text-[11px] gap-2'><FaClock/> Next Lecture</p>
         <div className="bg-white/50 text-[11px] rounded-4xl px-2">in 1h 30m</div>
      </div>
       
       <div className='flex flex-col gap-3 items-start'>
          <h className='font-semibold text-xl md-text-4xl my-3'>{nextLecture.course}</h>
          <p className='flex items-center gap-2'><FaUser/>{nextLecture.title}</p>
          <p className='flex items-center gap-2'><FaLocationDot/> {nextLecture.venue}</p>
          <p className='flex items-center gap-2'><FaClock/> {nextLecture.time}</p>
       </div>
      
    </div>
  )
}

export default NextLecture
