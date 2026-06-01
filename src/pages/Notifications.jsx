import React from 'react';
import NotificationDisplay from '../components/NotificationDisplay';
import {motion} from 'motion/react';

const Notifications = () => {
  return (
    <motion.div className='w-full px-4'
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, ease: 'easeOut' }}
>
     
      <NotificationDisplay/>
    </motion.div>
  )
}

export default Notifications
