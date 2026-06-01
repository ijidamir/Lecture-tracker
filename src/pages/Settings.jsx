import { useState } from 'react';
import {motion} from 'motion/react'

const Settings = () => {
  const [activeTab, setActiveTab] = useState('password');
  const [toast, setToast] = useState('');

 

  const [passwords, setPasswords] = useState({
    current: '',
    newPass: '',
    confirm: '',
  });

  const [notifPrefs, setNotifPrefs] = useState({
    venueChanges: true,
    announcements: true,
    eventReminders: false,
    emailNotifs: false,
  });

  const [strength, setStrength] = useState({ width: '0%', color: '', label: 'Enter a password' });

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2500);
  };

  const checkStrength = (val) => {
    let score = 0;
    if (val.length >= 8) score++;
    if (/[A-Z]/.test(val)) score++;
    if (/[0-9]/.test(val)) score++;
    if (/[^A-Za-z0-9]/.test(val)) score++;

    const map = {
      0: { width: '0%',   color: '#ef4444', label: 'Too weak' },
      1: { width: '25%',  color: '#ef4444', label: 'Weak' },
      2: { width: '50%',  color: '#f59e0b', label: 'Fair' },
      3: { width: '75%',  color: '#3b82f6', label: 'Good' },
      4: { width: '100%', color: '#22c55e', label: 'Strong ' },
    };

    setStrength(val ? map[score] : { width: '0%', color: '', label: 'Enter a password' });
  };

  const tabs = [, 'password', 'notifications'];

  return (
    <motion.div className='p-8  w-full min-h-screen'
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, ease: 'easeOut' }}
>

      {/* HEADER */}
      <h1 className='text-2xl font-bold text-gray-800'>Settings</h1>
      <p className='text-sm text-gray-400 mt-1 mb-6'>Manage your account preferences</p>

      {/* TABS */}
      <div className='flex gap-1 bg-gray-200 p-1 rounded-xl w-fit mb-7'>
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-2 rounded-lg text-sm font-medium capitalize transition ${
              activeTab === tab
                ? 'bg-white text-blue-500 shadow-sm'
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

  

      {/* PASSWORD */}
      {activeTab === 'password' && (
        <div className='bg-white rounded-2xl border border-gray-100 p-7'>
          <p className='font-bold text-gray-800 text-base'>Change Password</p>
          <p className='text-xs text-gray-400 mt-1 mb-6'>Make sure your new password is strong</p>

          <div className='flex flex-col gap-4 max-w-md'>
            <div className='flex flex-col gap-1.5'>
              <label className='text-xs font-semibold text-gray-700'>Current Password</label>
              <input
                type='password'
                placeholder='Enter current password'
                value={passwords.current}
                onChange={e => setPasswords({ ...passwords, current: e.target.value })}
                className='px-3 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition'
              />
            </div>
            <div className='flex flex-col gap-1.5'>
              <label className='text-xs font-semibold text-gray-700'>New Password</label>
              <input
                type='password'
                placeholder='Enter new password'
                value={passwords.newPass}
                onChange={e => {
                  setPasswords({ ...passwords, newPass: e.target.value });
                  checkStrength(e.target.value);
                }}
                className='px-3 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition'
              />
              {/* STRENGTH BAR */}
              <div className='h-1 rounded-full bg-gray-100 overflow-hidden'>
                <div
                  className='h-full rounded-full transition-all duration-300'
                  style={{ width: strength.width, background: strength.color }}
                />
              </div>
              <p className='text-xs text-gray-400'>{strength.label}</p>
            </div>
            <div className='flex flex-col gap-1.5'>
              <label className='text-xs font-semibold text-gray-700'>Confirm New Password</label>
              <input
                type='password'
                placeholder='Confirm new password'
                value={passwords.confirm}
                onChange={e => setPasswords({ ...passwords, confirm: e.target.value })}
                className='px-3 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition'
              />
            </div>
          </div>

          <button
            onClick={() => showToast('Password updated!')}
            className='mt-6 bg-blue-500 hover:bg-blue-600 text-white text-sm font-semibold px-6 py-2.5 rounded-lg transition'
          >
            Update Password
          </button>
        </div>
      )}

      {/* NOTIFICATIONS */}
      {activeTab === 'notifications' && (
        <div className='bg-white rounded-2xl border border-gray-100 p-7'>
          <p className='font-bold text-gray-800 text-base'>Notification Preferences</p>
          <p className='text-xs text-gray-400 mt-1 mb-6'>Choose what you want to be notified about</p>

          <div className='flex flex-col divide-y divide-gray-100'>
            {[
              { key: 'venueChanges',    label: 'Venue Changes',          sub: 'Get notified when a lecture venue is updated' },
              { key: 'announcements',   label: 'General Announcements',  sub: 'Receive general school announcements' },
              { key: 'eventReminders',  label: 'Event Reminders',        sub: 'Be reminded about upcoming campus events' },
              { key: 'emailNotifs',     label: 'Email Notifications',    sub: 'Also receive notifications via email' },
            ].map(item => (
              <div key={item.key} className='flex justify-between items-center py-4'>
                <div>
                  <p className='text-sm font-semibold text-gray-700'>{item.label}</p>
                  <p className='text-xs text-gray-400 mt-0.5'>{item.sub}</p>
                </div>
                <button
                  onClick={() => setNotifPrefs(prev => ({ ...prev, [item.key]: !prev[item.key] }))}
                  className={`relative w-11 h-6 rounded-full transition-colors duration-200 cursor-pointer flex-shrink-0 ${
                    notifPrefs[item.key] ? 'bg-blue-500' : 'bg-gray-200'
                  }`}
                >
                  <span
                    className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform duration-200 ${
                      notifPrefs[item.key] ? '-translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>

          <button
            onClick={() => showToast('Preferences saved!')}
            className='mt-4 bg-blue-500 hover:bg-blue-600 text-white text-sm font-semibold px-6 py-2.5 rounded-lg transition'
          >
            Save Preferences
          </button>
        </div>
      )}

      {/* TOAST */}
      {toast && (
        <div className='fixed bottom-6 right-6 bg-gray-900 text-white text-sm font-medium px-5 py-3 rounded-xl shadow-lg'>
          ✅ {toast}
        </div>
      )}

    </motion.div>
  );
};

export default Settings;
