// src/pages/StudentLogin.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useNotification } from '../context/notificationContext';
import logo from '../assets/Logo.png';
import {motion} from 'motion/react';

// Fake students data
const students = [
  { id: 'STU/2023/0042', password: 'david123', name: 'David Musa',   role: 'Student', department: 'Microbiology' },
  { id: 'STU/2023/0031', password: 'pass123',  name: 'Amina Bello',  role: 'Student', department: 'Computer Science' },
];

const StudentLogin = () => {
  const { login } = useNotification();
  const navigate   = useNavigate();

  const [form, setForm]   = useState({ id: '', password: '' });
  const [error, setError] = useState('');

  const handleLogin = () => {
    const found = students.find(
      s => s.id === form.id && s.password === form.password
    );

    if (found) {
      login(found);           // save user to context
      navigate('/dashboard'); // go to dashboard
    } else {
      setError('Invalid Student ID or Password');
    }
  };

  return (
    <motion.div className='min-h-screen w-full bg-gray-50  py-7 flex items-center justify-center'
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, ease: 'easeOut' }}
>
      <div className='bg-white rounded-3xl border border-gray-100 shadow-lg p-12 w-full  max-w-md'>

        <p className='font-bold text-gray-400 mb-6'>
          Lecture<span className='text-blue-500'>Link</span>
        </p>

        <div className='w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-2xl mb-5'>
          <img src={logo}  alt="" />
        </div>

        <h1 className='text-2xl font-bold text-gray-800 mb-1'>Student Login</h1>
        <p className='text-sm text-gray-400 mb-8'>Enter your student ID and password to continue</p>

        {error && (
          <p className='text-xs text-red-500 bg-red-50 px-4 py-2.5 rounded-lg mb-4'>
            ⚠️ {error}
          </p>
        )}

        <div className='flex flex-col gap-4'>
          <div className='flex flex-col gap-1.5'>
            <label className='text-xs font-semibold text-gray-700'>Student ID</label>
            <input
              type='text'
              placeholder='e.g. STU/2023/0042'
              value={form.id}
              onChange={e => setForm({ ...form, id: e.target.value })}
              className='px-3 py-3 border border-gray-200 rounded-xl text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition'
            />
          </div>
          <div className='flex flex-col gap-1.5'>
            <label className='text-xs font-semibold text-gray-700'>Password</label>
            <input
              type='password'
              placeholder='Enter your password'
              value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
              onKeyDown={e => e.key === 'Enter' && handleLogin()}
              className='px-3 py-3 border border-gray-200 rounded-xl text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition'
            />
          </div>
          <p className='text-xs text-blue-500 text-right cursor-pointer'>Forgot password?</p>
          <div className="flex flex-col gap justify-center">
          <button
            onClick={handleLogin}
            className='w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 rounded-xl transition'
          >
            Login as Student
          </button>

          <h1 className='text-center'>OR</h1>

          <button
            onClick={()=> navigate('/dashboard')}
            className='w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 rounded-xl transition'
          >
            Login as guest
          </button>

          </div>
          
        </div>

        <p className='text-xs text-gray-400 text-center mt-6'>
          Are you an admin?{' '}
          <span
            onClick={() => navigate('/adminlogin')}
            className='text-blue-500 font-medium cursor-pointer'
          >
            Login here
          </span>
        </p>
      </div>
    </motion.div>
  );
};

export default StudentLogin;
