import React from 'react'
import { FaCalendarAlt } from 'react-icons/fa'
import { timeTable } from '../data/timeTable.js'



const TimeTable = () => {

    const days = [
        {label:"MON ", key: "Mon"},
        {label:"TEU ", key: "Tue"},
        {label:"WED ", key: "Wed"},
        {label:"THU ", key: "Thu"},
        {label:"FRI ", key: "Fri"},
        {label:"SAT ", key: "Sat"}
    ]

   
  return (
    <div className='bg-white p-6 rounded-xl shadow-sm border border-gray-100 mt-4 '>
      <div className='flex justify-between items-center mb-2'>
        <h1 className='flex items-center gap-2'><FaCalendarAlt/>Timetable Overview</h1>
        <select className='text-sm font-semibold text-gray-500 bg-gray-50 border-none rounded-lg '>
            <option >This week</option>
        </select>
      </div>
{/* table section */}
      <div className='overflow-x-auto'>
        <table>
            <thead>
                <tr>
                    <th></th>
                    {days.map((days)=>(
                    <th key={days.key} className="text-[10px] text-gray-400  p-3 font-bold">
                        {days.label}
                    </th>
                    ))}
                </tr>
            </thead>
            <tbody>
                {timeTable.map((slot,index)=>(
                 <tr key={index}>
                    <td className='text-[10px] font-bold text-gray-400 uppercase align-top pt-4  px-2 whitespace-nowrap'>
                        {slot.time}
                    </td>
                   {/* day cells */}
                    {days.map((days)=>(
                     <td key={days.key} className={`p-2 min-w-25 ${slot[days.key]?slot[days.key].color:""}`} >
                       <div className=''>
                        {
                            slot[days.key]?(
                                <div className='flex flex-col'>
                                <h1 className='text-sm font-semibold'>{slot[days.key].code}</h1>  
                                <p className='text-[8px]'>{slot[days.key].venue}</p>
                                </div>
                                   
                            ):(
                                ""
                            )
                        }
                        
                        </div>   
                      </td>
                    ))}
                 </tr>
                ))}
            </tbody>
        </table>
      </div>
    </div>
  )
}

export default TimeTable
