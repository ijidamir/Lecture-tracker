import React from 'react';
import { useState } from 'react';
import { announcement } from '../data/announcement';
import { useNotification } from '../context/notificationContext';
import {motion} from 'motion/react'

const NotificationDisplay = ({setReadIds}) => {
    
   
  const {readIds,handleClick,markAllRead,unreadCount} = useNotification()
  
  
  const [filter,setFilter] = useState('all');  

    const filtered = announcement.filter((data,id)=>
    {
      if( filter === "unread") return !readIds.has(id)
      if(filter === "read") return readIds.has(id)
      return true;
    }
    )

    const containerVariants = {
      hidden: {},
      show: {
        transition: {
          staggerChildren: 0.08
        }
      }
    };
    
    const itemVariants = {
      hidden: { opacity: 0, y: 16 },
      show:   { opacity: 1, y: 0, transition: { duration: 0.3 } }
    };
    
   

  return (
    <motion.div className='border border-gray-100 flex flex-col'
    variants={containerVariants}
     initial='hidden'
    animate='show'
>
         <div className='flex justify-between items-center px-2 py-4 mt-5'>
        <div>
          <h1 className="font-bold text-xl">Notifications</h1>
          <p className='text-xs text-gray-400'>Stay connected with your latest activities and messages</p>
        </div>
         <div  onClick={markAllRead} className='bg-purple-700 px-3 py-1 cursor-pointer rounded-3xl text-white text-sm'> Mark All  as Read</div>
      </div>
{/* filter tabs */}
       <div className='flex gap-2 mb-5 bg-gray-200 p-1 rounded-xl w-fit'>
       {['all','unread','read'].map(
        tab =>(
        <button key={tab} onClick={()=> setFilter(tab)} 
        
        className={`px-4 py-1.5 rounded-lg text-sm font-medium capitalize transition
        ${filter === tab ? 'bg-white text-indigo-600 shadow-sm items-center':
        "text-gray-500 hover:text-gray-700 items-center"}`}>
          {tab}
          {tab==='unread'&& unreadCount > 0 && 
          <span className="bg-red-500 text-white text-[8px] px-1.5 py-0.5 rounded-full">
            {unreadCount}</span>}

           
           
        </button>    
        )
       )}
       </div>

       <div className='px-2 py-3 bg-white shadow-xl rounded-xl max-h-125 overflow-x-auto '>
       <div className='grid grid-cols-[2.5fr_1fr_1fr_1fr] bg-white px-2 py-3 '>
       <h2 className='text-sm text-gray-600'>Notifications</h2>
      
        <p className='text-sm text-gray-600'>Type</p>
        <p className='text-sm text-gray-600'>Time</p>
        <p className='text-sm text-gray-600'>status</p>
       
      
      </div>
      <div className='bg-white px-2'>
        {filtered.map((data,id)=>(
               <motion.div  key={id}
               variants={itemVariants}
               className='grid grid-cols-[2.5fr_1fr_1fr_1fr] px- py-2 bg-white'>
                 <p className='text-sm'>{data.ann}</p>
                  <p className={`text-xs ${data.color}`}>{data.category}</p>
                  <p className='text-xs'>{data.time}</p>
                  <button onClick={()=> handleClick(id)}
                  className={` ${readIds.has(id)? 'bg-white border border-gray-100 text-black': 'text-purple-500 bg-purple-200'}`}
                  >
                    {readIds.has(id)? 'Read':"Unread"} </button>
                
               </motion.div>
            )
        
          
        )}
       </div>
       </div>
     
    </motion.div>
  )
        }

export default NotificationDisplay
