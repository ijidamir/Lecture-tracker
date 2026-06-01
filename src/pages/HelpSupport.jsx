import { useState } from 'react';
import {motion,AnimatePresence} from 'motion/react'

const faqs = [
  { q: 'How do I find my lecture venue?',        a: 'Go to Search Lecture, type your course code (e.g. MCB301) and the venue will appear on the result card.' },
  { q: 'How do I mark notifications as read?',   a: 'Go to the Notifications page and click the Unread button next to any notification. You can also use Mark All as Read at the top.' },
  { q: 'How do I change my password?',           a: 'Go to Settings, click the Password tab, enter your current password and your new one, then click Update Password.' },
  { q: 'Who can access the Admin panel?',        a: 'Only users with the Admin role can access the Admin panel. Contact your system administrator if you need access.' },
  { q: 'Why am I not receiving notifications?',  a: 'Check your Notification Preferences in Settings and make sure the relevant toggles are turned on.' },
];

const HelpSupport = () => {
  const [openFaq, setOpenFaq] = useState(null);
  const [toast, setToast]     = useState('');

  const [contact, setContact] = useState({
    name: '', email: '', category: 'General Inquiry', message: ''
  });

  const [bug, setBug] = useState({
    page: 'Notifications',
    severity: 'Low — minor visual issue',
    description: '', steps: ''
  });

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const toggleFaq = (index) => {
    setOpenFaq(prev => prev === index ? null : index);
  };

  return (
    <motion.div className='p-8  min-h-screen transition '
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, ease: 'easeOut' }}
>

      {/* HEADER */}
      <h1 className='text-2xl font-bold text-gray-800'>Help & Support</h1>
      <p className='text-sm text-gray-400 mt-1 mb-8'>We're here to help. Find answers or get in touch.</p>

      {/* QUICK CARDS */}
      <div className='grid grid-cols-2 gap-4 mb-8'>
        {[
          { icon: '❓', label: 'Browse FAQs',     sub: 'Find answers to common questions',    bg: 'bg-blue-50'  },
          { icon: '🐛', label: 'Report a Bug',    sub: 'Found something broken? Let us know', bg: 'bg-red-50'   },
        ].map(card => (
          <div key={card.label} className='bg-white rounded-2xl border border-gray-100 p-5 hover:border-blue-300 hover:shadow-md transition cursor-pointer'>
            <div className={`w-10 h-10 ${card.bg} rounded-xl flex items-center justify-center text-xl mb-3`}>
              {card.icon}
            </div>
            <p className='font-bold text-gray-800 text-sm'>{card.label}</p>
            <p className='text-xs text-gray-400 mt-1'>{card.sub}</p>
          </div>
        ))}
      </div>

      {/* FAQ + CONTACT */}
      <div className='grid grid-cols-2 gap-5 mb-5'>

        {/* FAQ */}
        <div className='bg-white rounded-2xl border border-gray-100 p-6'>
          <p className='font-bold text-gray-800'>Frequently Asked Questions</p>
          <p className='text-xs text-gray-400 mt-1 mb-5'>Click a question to see the answer</p>
          {faqs.map((faq, index) => (
            <div
              key={index}
              className='border-b border-gray-100 last:border-none py-3 cursor-pointer'
              onClick={() => toggleFaq(index)}
            >
              <div className='flex justify-between items-center'>
                <p className='text-sm font-medium text-gray-700'>{faq.q}</p>
                <span className={`text-gray-400 text-xs transition-transform duration-200 ${openFaq === index ? 'rotate-180' : ''}`}>
                  ▼
                </span>
              </div>
              <AnimatePresence>
              {openFaq === index && (
                <motion.p 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
                className='text-xs text-gray-400 mt-2 leading-relaxed'>{faq.a}</motion.p>
              )}
              </AnimatePresence>
              
            </div>
          ))}
        </div>

        {/* CONTACT FORM */}
        <div className='bg-white rounded-2xl border border-gray-100 p-6'>
          <p className='font-bold text-gray-800'>Contact Support</p>
          <p className='text-xs text-gray-400 mt-1 mb-5'>We'll respond within 24 hours</p>
          <div className='flex flex-col gap-3'>
            <div className='flex flex-col gap-1.5'>
              <label className='text-xs font-semibold text-gray-700'>Full Name</label>
              <input
                type='text' placeholder='David Musa'
                value={contact.name}
                onChange={e => setContact({ ...contact, name: e.target.value })}
                className='px-3 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition'
              />
            </div>
            <div className='flex flex-col gap-1.5'>
              <label className='text-xs font-semibold text-gray-700'>Email Address</label>
              <input
                type='email' placeholder='david.musa@university.edu'
                value={contact.email}
                onChange={e => setContact({ ...contact, email: e.target.value })}
                className='px-3 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition'
              />
            </div>
            <div className='flex flex-col gap-1.5'>
              <label className='text-xs font-semibold text-gray-700'>Category</label>
              <select
                value={contact.category}
                onChange={e => setContact({ ...contact, category: e.target.value })}
                className='px-3 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition'
              >
                <option>General Inquiry</option>
                <option>Technical Issue</option>
                <option>Account Problem</option>
                <option>Other</option>
              </select>
            </div>
            <div className='flex flex-col gap-1.5'>
              <label className='text-xs font-semibold text-gray-700'>Message</label>
              <textarea
                rows={3} placeholder='Describe your issue...'
                value={contact.message}
                onChange={e => setContact({ ...contact, message: e.target.value })}
                className='px-3 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition resize-none'
              />
            </div>
            <button
              onClick={() => showToast('Message sent! We will respond within 24hrs.')}
              className='bg-blue-500 hover:bg-blue-600 text-white text-sm font-semibold py-2.5 rounded-lg transition'
            >
              Send Message
            </button>
          </div>
        </div>
      </div>

      {/* BUG REPORT */}
      <div className='bg-white rounded-2xl border border-gray-100 p-6'>
        <p className='font-bold text-gray-800'>🐛 Report a Bug</p>
        <p className='text-xs text-gray-400 mt-1 mb-5'>Help us improve by reporting any issues</p>
        <div className='grid grid-cols-2 gap-4'>
          <div className='flex flex-col gap-1.5'>
            <label className='text-xs font-semibold text-gray-700'>Page / Feature</label>
            <select
              value={bug.page}
              onChange={e => setBug({ ...bug, page: e.target.value })}
              className='px-3 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition'
            >
              {['Notifications', 'Search Lecture', 'Timetable', 'Settings', 'Dashboard', 'Other'].map(p => (
                <option key={p}>{p}</option>
              ))}
            </select>
          </div>
          <div className='flex flex-col gap-1.5'>
            <label className='text-xs font-semibold text-gray-700'>Severity</label>
            <select
              value={bug.severity}
              onChange={e => setBug({ ...bug, severity: e.target.value })}
              className='px-3 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition'
            >
              <option>Low — minor visual issue</option>
              <option>Medium — feature not working</option>
              <option>High — page is broken</option>
            </select>
          </div>
          <div className='flex flex-col gap-1.5 col-span-2'>
            <label className='text-xs font-semibold text-gray-700'>Describe the Bug</label>
            <textarea
              rows={3} placeholder='What happened? What did you expect to happen?'
              value={bug.description}
              onChange={e => setBug({ ...bug, description: e.target.value })}
              className='px-3 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition resize-none'
            />
          </div>
          <div className='flex flex-col gap-1.5 col-span-2'>
            <label className='text-xs font-semibold text-gray-700'>Steps to Reproduce</label>
            <textarea
              rows={3} placeholder='1. Go to...  2. Click...  3. See error...'
              value={bug.steps}
              onChange={e => setBug({ ...bug, steps: e.target.value })}
              className='px-3 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition resize-none'
            />
          </div>
        </div>
        <button
          onClick={() => showToast('Bug reported! Thank you.')}
          className='mt-4 bg-red-500 hover:bg-red-600 text-white text-sm font-semibold px-6 py-2.5 rounded-lg transition'
        >
          Submit Bug Report
        </button>
      </div>

      {/* TOAST */}
      {toast && (
        <div className='fixed bottom-6 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-sm font-medium px-5 py-3 rounded-xl shadow-lg z-50'>
          ✅ {toast}
        </div>
      )}

    </motion.div>
  );
};

export default HelpSupport;