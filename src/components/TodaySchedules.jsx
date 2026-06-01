import React from 'react'
import { FaCalendarAlt } from 'react-icons/fa'


const TodaySchedules = ({lecture}) => {
  return (

    
    <div >
      
      <div className='flex  justify-between items-center gap-3 '>
      <p className='text-[11px] w-12  '>{lecture.time}</p>
      <div className='h-7 border bg-gray-600 mx-4 '></div>
      <div className="flex-1">
        <p className='text-[7px]'>{lecture.course}-{lecture.title}</p>
        <p className='text-[5px]'>{lecture.lecturer}</p>
      </div>
      <div className=' text-[5px] w-6 p-1 rounded-sm bg-blue-100 whitespace-nowrap'>{lecture.venue}</div>

    </div>
    </div>
  )
}

export default TodaySchedules
