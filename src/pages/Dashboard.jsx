import React from 'react';
import Announcement from '../components/Announcement';
import LectureDisplay from '../components/LectureDisplay';
import {motion} from 'motion/react'

const Dashboard = () => {
  return (
    <motion.div className='flex'
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, ease: 'easeOut' }}
  >
     <LectureDisplay/>
     <Announcement/> 
    </motion.div>
  )
}

export default Dashboard
