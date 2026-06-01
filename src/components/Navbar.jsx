import React from 'react';
import{FaTachometerAlt,FaSearch,FaBell,FaShieldAlt,FaCog,FaQuestionCircle,FaQuestion,FaSignOutAlt,FaCalendar}from "react-icons/fa";
import { Link,useLocation } from 'react-router';
import phone from '../assets/phone.png';
import { useNotification } from '../context/notificationContext';
import {motion} from 'motion/react'


const Navbar = () => {
  const {unreadCount} = useNotification()
  const location = useLocation()
  const hideOn = ['/','/adminlogin'];
     
  if (hideOn.includes(location.pathname) ) return null;

   const MotionLink = motion(Link)

  return (
    <nav className=' bg-white px-6 py-4  w-64 shadow-md mb-6'>
      <div >
        <ul className="flex flex-col gap-6 font-medium w-50">
          <MotionLink whileHover={{ x: 4 }} transition={{ duration: 0.15 }}
          className='nav-item' to={"/dashboard"}><li className={` flex items-center gap-2 transiton-colors duration-200 ease-out cursor-pointer py-2 px-2  ${location.pathname === "/dashboard"&& "bg-blue-300" }`}><FaTachometerAlt/> Dashboard</li></MotionLink>
          <MotionLink  whileHover={{ x: 4 }}  transition={{ duration: 0.15 }}
          className='nav-item' to={"/timetable"}><li className={` flex items-center gap-2 cursor-pointer py-2 transiton-colors duration-200 ease-out px-2  ${location.pathname === "/timetable" && "bg-blue-300" }`}><FaCalendar/> Timetable</li></MotionLink>
          <MotionLink whileHover={{ x: 4 }}  transition={{ duration: 0.15 }}
           className='nav-item'to={"/searchLecture"}><li className={` flex items-center gap-2 cursor-pointer transiton-colors duration-200 ease-out py-2 px-2  ${location.pathname === "/searchLecture" && "bg-blue-300" }`}><FaSearch/> Search Lecture </li></MotionLink>
          <MotionLink whileHover={{ x: 4 }} transition={{ duration: 0.15 }}
          className='nav-item' to={"/notifications"}><li className={` flex items-center gap-2 cursor-pointer transiton-colors duration-200 ease-out py-2 px-2  ${location.pathname === "/notifications" && "bg-blue-300" }`}><FaBell/> <div>Notifications <span className='bg-red-500 text-white text-[8px] px-1.5 py-0.5 rounded-full'>{unreadCount}</span></div> </li></MotionLink>
          <MotionLink whileHover={{ x: 4 }} transition={{ duration: 0.15 }}
          className='nav-item' to={"/settings"}><li className={` flex items-center gap-2 cursor-pointer transiton-colors duration-200 ease-out py-2 px-2  ${location.pathname === "/settings" && "bg-blue-300" }`}><FaCog/>Settings</li></MotionLink>
          <MotionLink whileHover={{ x: 4 }} transition={{ duration: 0.15 }}
          className='nav-item'to={"/helpSupport"}><li className={` flex items-center gap-2 cursor-pointer transiton-colors duration-200 ease-out py-2 px-2  ${location.pathname === "/helpSupport" && "bg-blue-300" }`}><FaQuestionCircle/>Help & support</li></MotionLink>
          <MotionLink  whileHover={{ x: 4 }} transition={{ duration: 0.15 }}
           className='nav-item'to={"/logout"}><li coutlassName={` flex items-center gap-2 cursor-pointer transiton-colors duration-200 ease-out py-2 px-2  ${location.pathname === "/logout" && "bg-blue-300" }`}><FaSignOutAlt/>Logout</li></MotionLink>
          </ul>
      </div>

      <div className='bg-gray-200  flex flex-col px-4 py-4 my-10 rounded-2xl'>
       <div className='flex justify-center '><img src={phone} alt=""  width={50}/></div>
        <h1 className='flex justify-center font-bold mt-2'>Never miss a class</h1>
        <p className='flex justify-center px-2 py-2'>Get notified when a lecture venue changes</p>
         <button className='bg-blue-600 py-2 rounded-sm cursor-pointer'>Enable Notifications</button>
      </div>
    </nav>
  )
}

export default Navbar
