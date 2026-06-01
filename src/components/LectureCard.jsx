import React from 'react'

const LectureCard = ({lecture}) => {
  
  return (
    <div className='flex flex-col border border-gray-200 rounded-xl shadow-xl px-2 py-1'>
      <div className="flex items-center justify-between  ">
        <h1 className='font-semibold text-sm text-gray-600 '>{lecture.course}</h1>
        <p className='text-[7px]'>Venue:{lecture.venue}</p>
      </div>
      
      <p className='text-[8px]'>Time:{lecture.time}</p>
      
        
    
    </div>
  )
}

export default LectureCard
