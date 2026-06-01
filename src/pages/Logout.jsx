import { useNavigate } from 'react-router-dom';
import {motion} from 'motion/react';

const Logout = () => {
  const navigate = useNavigate();

  const handleLogout = () => { 
    localStorage.clear();
    navigate('/');
  };

  return (
    <motion.div className='min-h-screen w-full bg-gray-50 flex items-center justify-center'
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, ease: 'easeOut' }}
>
      <div className='bg-white rounded-3xl border border-gray-100 shadow-lg p-12 w-full max-w-md text-center'>

        {/* LOGO */}
        <p className='font-bold text-gray-400 mb-8'>
          Lecture<span className='text-blue-500'>Link</span>
        </p>

        {/* ICON */}
        <div className='w-18 h-18 bg-red-50 rounded-full flex items-center justify-center text-4xl mx-auto mb-6'>
          🚪
        </div>

        {/* TITLE */}
        <h1 className='text-2xl font-bold text-gray-800 mb-2'>Signing Out</h1>
        <p className='text-sm text-gray-400 leading-relaxed mb-8'>
          Are you sure you want to log out?<br/>
          You'll need to sign in again to access your account.
        </p>

        {/* USER INFO */}
        <div className='flex items-center gap-3 bg-gray-50 rounded-2xl px-4 py-3 mb-7 text-left'>
          <div className='w-11 h-11 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold flex-shrink-0'>
            D
          </div>
          <div>
            <p className='text-sm font-semibold text-gray-800'>David Musa</p>
            <p className='text-xs text-gray-400 mt-0.5'>🎓 Student</p>
          </div>
        </div>

        {/* BUTTONS */}
        <button
          onClick={handleLogout}
          className='w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-3 rounded-xl transition mb-3'
        >
          Yes, Log Me Out
        </button>
        <button
          onClick={() => navigate(-1)}
          className='w-full bg-gray-100 hover:bg-gray-200 text-gray-500 font-semibold py-3 rounded-xl transition'
        >
          Cancel — Go Back
        </button>

      </div>
    </motion.div>
  );
};

export default Logout;
