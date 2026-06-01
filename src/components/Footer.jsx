import React from 'react'

const Footer = () => {
  return (
    <div className='flex items-center justify-between  px-3 py-4 '>
      <p className='text-sm text-gray-600'>&copy; 2026 LectureLink . All rights reserved.</p>
      <div className="flex items-center  gap-4 justify text-gray-700">
        <h3 className="cursor-pointer text-sm">Privacy policy</h3>
        <h3 className="cursor-pointer text-sm">Terms of use</h3>
        <h3 className="cursor-pointer text-sm">Contact</h3>
      </div>
    </div>
  )
}

export default Footer
