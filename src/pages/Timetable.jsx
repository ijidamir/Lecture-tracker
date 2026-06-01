import React from 'react';
import Colors from '../components/Colors';
import TimeTable from '../components/TimeTable';
import {motion} from 'motion/react'


const Timetable = () => {

    
  return (
    <motion.div className='px-3'
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, ease: 'easeOut' }}
>
      <h1 className='text-xl font-bold mt-4'>Your Full Academic Timetable</h1> 
      <TimeTable/>
      <div className='flex items-center gap-5'>
      <Colors/>
      </div>
      

    </motion.div>

  )
}

export default Timetable
