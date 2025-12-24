import React from 'react'

const AcceptTask = ({data}) => {
  return (
    <div className='shrink-0 p-5 h-[70%] w-[30%]  bg-red-400 rounded-xl'>
        <div className='flex justify-between items-center'>
          <h3 className='bg-[#D2042D] text-sm px-3 py-1 rounded'>{data.category}</h3>
          <h4 className='text-sm'>{data.date}</h4>
        </div>
        <h2 className='mt-5 text-2xl font-semibold'>{data.title}</h2>
        <p className='text-sm mt-2'>{data.description}</p>
        <div className='flex justify-between mt-4'>
          <button className='bg-[#D2042D] rounded py-1 px-2 text-sm'>Mark as Completed</button>
          <button className='bg-[#D70040] rounded py-1 px-2 text-sm'>Mark as Failed</button>
        </div>
      </div>
  )
}

export default AcceptTask
