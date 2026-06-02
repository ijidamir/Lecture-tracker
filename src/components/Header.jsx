import React from 'react';
import image from '../assets/profile.png';
import logo from '../assets/Logo.png';
import{FaBell} from 'react-icons/fa';
import { useNotification } from '../context/notificationContext';
import { useLocation } from 'react-router';

const Header = () => {

  const location = useLocation()
  
  const hideOn = ['/','/adminlogin',];
     
  if (hideOn.includes(location.pathname) ) return null;


  const {unreadCount}=useNotification()
  return (
    <div className='flex justify-between w-full items-center bg-white py-1 px-4'>
     <div className='flex items-center gap-6 '>
        <div className='flex items-center gap-2'>
        <img src={logo} width={60} alt="" /><h1 className='text-3xl md:text-4xl font-bold mb-4'>Lecture<span className='bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent'>Link</span>  </h1>
        </div>
       </div>
           

      <div className='flex items-center gap-4'>
        <div className='relative'>
        <FaBell size={20}/>
        <span className='absolute bg-red-500 rounded-full px-1 text-xs -top-2 -right-1'>{unreadCount}</span>
        </div>
        
         <img src={image} alt=""  className='w-9 h-9 rounded-full'/>
         <div className='flex flex-col'>
            <h3 className='font-bold'>David Musa</h3>
            <h3>Student</h3>
         </div>
      </div>

    </div>
  )
}

export default Header
