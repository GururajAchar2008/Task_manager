import React from 'react'

const AddedTasks = ({ tasks = [], onDelete, onToggle }) => {
  if (!tasks.length) {
    return (
      <div className='text-center text-[#304674] px-4'>
        No tasks yet — add one on the left.
      </div>
    )
  }

  return (
    <div className='flex flex-col gap-4 px-2 sm:px-0'>
      {tasks.map(task => (
        <div
          key={task.id}
          className={`w-full bg-blue-200 mt-2 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3 sm:px-5 relative ${task.completed ? 'opacity-60 line-through' : ''}`}
        >
          <div className='flex items-start gap-4 w-full'>
            <div className='w-12 h-12 sm:w-16 sm:h-16 flex-shrink-0 flex items-center justify-center rounded-full overflow-hidden border border-gray-300'>
              <img
                src='https://img.freepik.com/premium-vector/businessman-planning-with-pencilcategorized-sticky-notes-work-project-management-goal-list_101179-2679.jpg?semt=ais_hybrid&w=740&q=80'
                alt='task-icon'
                className='w-full h-full object-cover'
              />
            </div>
            <div className='flex-1 min-w-0'>
              <h2 className='font-bold text-md text-[#304674] truncate'>{task.title}</h2>
              <p className='text-sm text-[#304674] mt-1 break-words max-w-full'>{task.details}</p>
            </div>
          </div>

          <div className='flex gap-2 items-center sm:flex-col sm:items-end'>
            <button
              onClick={() => onToggle?.(task.id)}
              className='px-3 py-1 text-xs sm:text-sm bg-green-500 text-white rounded-lg hover:bg-green-700 transition'
            >
              {task.completed ? 'Undo' : 'Complete'}
            </button>
            <button
              onClick={() => onDelete?.(task.id)}
              className='px-3 py-1 text-xs sm:text-sm bg-red-500 text-white rounded-lg hover:bg-red-700 transition'
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default AddedTasks