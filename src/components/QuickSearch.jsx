import React from 'react'
import { useState } from 'react';
import { lectures } from '../data/lecture';
import SearchBar from './SearchBar';
import LectureCard from './lectureCard';
import { recentSearches } from '../data/recentSearches';
import { FaSearch ,FaTimes} from 'react-icons/fa';


const QuickSearch = () => {
    const [search,setSearch]= useState("");
    const filterCourse = lectures.filter((lecture)=>lecture.code.toLowerCase().includes(search.toLowerCase()))


  return (
    <div className='flex flex-col gap-2 mt-3 p-2 bg-white rounded-xl shadow-xl h-[352px]  overflow-x-auto'>
       
        <h1 className='flex items-center gap-2'><FaSearch/> Quick Search</h1>
         <h3 className='text-[8px] text-gray-700 '>find any lecture by cousre code</h3>
         <SearchBar search={search} setSearch={setSearch}/>
         <div className=''>
          { search.trim() === "" ?(                
            <div>
                <h2 className='text-gray-600 pl-4 font-semibold  mb-2'>Recent searches</h2>
                {recentSearches.map((code,index)=>(
                 <div className='flex items-center gap-3 border-b border-gray-400 shadow-xl text-gray-700 mb-1'>
                    <FaTimes size={10} className="cursor-pointer"/> <h1>{code}</h1>
                 </div>
                ))}
            </div>
          ) :(filterCourse.map((lecture)=>(
            <LectureCard key={lecture.id} lecture={lecture}/>
          )))}
         </div>
     
    </div>
  )
}

export default QuickSearch
