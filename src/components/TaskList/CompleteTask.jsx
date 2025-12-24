import React from 'react'

const CompleteTask = ({data}) => {
  return (
    <div className='shrink-0 p-5 h-[70%] w-[30%]  bg-blue-400 rounded-xl'>
        <div className='flex justify-between items-center'>
          <h3 className='bg-[#4169E1] text-sm px-3 py-1 rounded'>{data.category}</h3>
          <h4 className='text-sm'>{data.date}</h4>
        </div>
        <h2 className='mt-5 text-2xl font-semibold'>{data.title}</h2>
        <p className='text-sm mt-2'>{data.description}</p>
        <div className='mt-2'>
          <button className='bg-[#4169E1] w-full rounded py-1 px-2 text-sm'>Complete</button>
        </div>
      </div>
  )
}

export default CompleteTask
