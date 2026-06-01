import React from 'react';
import { useState } from 'react';
import {  FaBullhorn, FaCalendarAlt,} from 'react-icons/fa';
import { announcement } from '../data/announcement';
import QuickSearch from './QuickSearch';



const Announcement = () => {
    

    
  return (
    <div className=' flex flex-col px-3 '>
      <div className=' flex bg-white  gap-3 items-center w-64 mt-6 shadow-xl py-3 px-4 rounded-xl '>
      <FaCalendarAlt/>
     <h1 className='text-md'> Monday,18 May 2026</h1>
      </div>

      <div className='flex flex-col  bg-white mt-8 py-3 px-3  w-64 shadow-xl rounded-xl max-h-70 overflow-x-auto'>
       <h1 className='flex items-center gap-2 pb-2'> <FaBullhorn size={20}/>  Announcements</h1>
       {announcement.map((data,index)=>(
           <div key={index} className="flex flex-col gap-1   items-start mb-1 border-b border-gray-400 ">
            <h3 className={`${data.color} text-[7px] rounded-sm p-1`}>{data.category}</h3>
            <p className='text-[12px]'>{data.ann}</p>

            <h4 className='text-[8px] text-blue-400 cursor-pointer'>view details</h4>
           </div>
       ))}
       <h1 className='text-center text-[8px] text-blue-400 cursor-pointer'>See all announcements</h1>
      </div>

     <QuickSearch/>

    </div>
  )
}

export default Announcement
