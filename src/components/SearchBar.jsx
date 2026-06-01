import React from 'react'

const SearchBar = ({search,setSearch}) => {
  return (
    <div className=''>
      <input type="text" placeholder='search by course code...' value={search}
      onChange={(e)=> setSearch(e.target.value)} 
      className='w-full  px-4 py-2 items-center rounded-xl border border-gray-300 outline-none
      focus:ring-2 focus:ring-blue-500'/>
    </div>
  )
}

export default SearchBar
