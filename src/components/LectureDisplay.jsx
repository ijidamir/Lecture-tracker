import React from 'react'
import { FaCalendarAlt } from 'react-icons/fa'
import { todayLecture } from '../data/todayLecture'
import NextLecture from './NextLecture'
import TimeTable from './TimeTable'
import TodaySchedules from './TodaySchedules'


const LectureDisplay = () => {

   const nextLecture = todayLecture[0]
  
  return (
    <div className='w-130'>
         <h1 className='font-bold text-xl md:text-3xl mt-6'>Welcome back,David</h1>
         <p>Here's what's happening with your lectures today</p>

         <div className="flex gap-4 mt-5">
        <NextLecture nextLecture={nextLecture}/>
        <div className='flex flex-col rounded-xl shadow-xl bg-white p-3  w-60 border border-white '>
        <div className="flex justify-between items-center mb-2 mb-8">
        <h1 className="flex items-center gap-1  text-sm"><FaCalendarAlt/> Today's Schedules</h1>
        <p className='text-blue-500 cursor-pointer text-[7px]'>veiw full timetable</p>
      </div>

          {todayLecture.map((lecture,id)=>(
            <TodaySchedules lecture={lecture} key={id}/>
          ))}
        </div>
         </div>

         <TimeTable/>
        
      
    </div>
  )
}

export default LectureDisplay
