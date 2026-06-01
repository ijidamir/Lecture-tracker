import React from 'react';
import { useState } from 'react';
import Navbar from './components/Navbar';
import { BrowserRouter as Router,Routes,Route,useLocation } from 'react-router';
import Footer from './components/Footer';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import Timetable from './pages/Timetable';
import SearchLecture from './pages/SearchLecture';
import Notifications from './pages/Notifications';
import Settings from './pages/Settings';
import HelpSupport from './pages/HelpSupport';
import Logout from './pages/Logout';
import StudentLogin from './pages/StudentLogin';
import AdminLogin from './pages/AdminLogin';


const App = () => {
 
  return (
    <div className='min-h-screen bg-gray-100  '>
      <Header />
     
        <div className='flex gap-4'>
        <Navbar/>
           <Routes>
           <Route path='/' element={<StudentLogin/>} />
            <Route path='/dashboard' element={<Dashboard/>}/>
            <Route path='/timetable' element={<Timetable/>}/>
            <Route path='/searchLecture' element={<SearchLecture/>}/>
            <Route path='/notifications' element={<Notifications />}/>
            <Route path='/settings' element={<Settings />}/>
            <Route path='/helpSupport' element={<HelpSupport />}/>
            <Route path='/logout' element={<Logout />}/>
            <Route path='/adminlogin' element={<AdminLogin />}/>
           </Routes> 
        </div>
        

     
    <Footer/> 
    </div>
  )
}

export default App
