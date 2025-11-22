import React from 'react'
import AddedTasks from './addedTasks.jsx'

const Tasks = ({ tasks = [], onDelete, onToggle }) => {
  return (
    <>
      <div className='w-full flex flex-col sm:flex-row items-center sm:items-start gap-4 border-b-2 border-gray-300 pb-3'>
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRMStnVN682h0gtEi0fscNhPrBg1VS9IFL3Q&s"
          alt="tacks"
          className='hidden sm:block w-20 h-20 object-contain'
        />
        <h3 className='font-bold text-center sm:text-left text-sm sm:text-base'>
          Your added and existing tasks will be displayed in this block
        </h3>
      </div>
      <div className='mt-4'>
        <AddedTasks tasks={tasks} onDelete={onDelete} onToggle={onToggle} />
      </div>
    </>
  )
}

export default Tasks