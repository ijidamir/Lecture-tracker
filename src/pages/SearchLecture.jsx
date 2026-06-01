import React from 'react';
import { useState } from 'react';
import { lectures } from '../data/lecture';
import {motion} from 'motion/react';


const SearchLecture = () => {
  const [query,setQuery] = useState('');
 
  const results = query.trim() ? lectures.filter((data)=> data.code.toLowerCase().includes(query.trim().toLowerCase())) : []
  
  return (
    <motion.div className=' w-full min-h-screen p-15'
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, ease: 'easeOut' }}
>

     <div className='my-6 '>
         <h1 className='text-2xl font-bold text-gray-800'> Search Lecture</h1>
         <p className='text-sm text-gray-400 mt-1'>Find any Lecture by course Code</p>
      </div> 
         <div className='bg-white p-4  h-screen mx-1 overflow-x-auto rounded-xl'>
         <div className=" flex flex-col gap-2 max-w-80 mb-6">
       <div className='flex gap-1 '>
       <input type="text"
       value={query}
       onChange={(e) => setQuery(e.target.value)} 
       placeholder="Enter course code e.g. MCB301"
       className='bg-gray-100 w-90 px-2 py-2   rounded-xl'/>
        <button className=' bg-blue-500 hover:bg-blue-600 text-sm font-semibold px-4 py-1 rounded-lg transition'
        whileTap={{ scale: 0.95 }}
        whileHover={{ scale: 1.02 }}>
          Search
        </button>
        </div> 
        <p className='text-xs text-gray-400 ml-1  pl-1'>Try: MCB301,CSC207</p>
        
      </div>
      {!query && (
          <div className='text-center py-20'>
            <p className='text-sm text-gray-400 '> No Lectures found for that cousre</p>
          </div>
        )}

        {results.length > 0 && (
          <>
          <p className='text-xs font-semibold uppercase tracking-widest text-gray-400 mb-4'>
           {results.length} result{results.length > 1 ? 's' : ''}  
           </p>
            {results.map((lecture,id)=>(
              <div key={id} className="bg-white rounded-2xl p-5 border border-gray-100 mb-2 hover:border-blue-300 hover:shadow-md transition">
                <div>
                  <p className="font-bold text-gray-800 text-lg">{lecture.code}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{lecture.name}</p>
                </div>
                <hr className='border-gray-100 mb-4'/>
                <div className='flex flex-col gap-2.5'>
                 <div className='flex items-center gap-2 txt-sm text-gray-700'>
                 <span className="text-xs text-gray-400 w-14">Lecturer</span>
                  {lecture.lecturer}
                 </div>
                 <div className='flex items-center gap-2 txt-sm text-gray-700'>
                 <span className="text-xs text-gray-400 w-14">Venue</span>
                  {lecture.venue}
                 </div>
                 <div className='flex items-center gap-2 txt-sm text-gray-700'>
                 <span className="text-xs text-gray-400 w-14">Day</span>
                  {lecture.day}
                 </div>
                 <div className='flex items-center gap-2 txt-sm text-gray-700'>
                 <span className="text-xs text-gray-400 w-14">Time</span>
                  {lecture.time}
                 </div>
               </div>
             </div>
              
              
              
              
            ))}
         
          </>
        )}
         </div>
     
    </motion.div>
  )
}

export default SearchLecture
