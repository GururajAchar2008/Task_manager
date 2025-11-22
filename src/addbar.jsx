import React, { useState } from 'react'

const Addbar = ({ onAdd }) => {
  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')

  const submit = (e) => {
    e.preventDefault()
    const t = title.trim()
    if (!t) return
    onAdd?.({ title: t, details: details.trim() })
    setTitle('')
    setDetails('')
  }

  return (
    <div className='w-full max-w-xl px-4 sm:px-6 lg:px-8 flex flex-col gap-6 items-center'>
      <h1 className='text-xl sm:text-2xl text-[#304674] font-bold text-center'>
        Add Your Task Here
      </h1>
      <form onSubmit={submit} className='w-full flex flex-col gap-4'>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          type="text"
          placeholder="Enter your Task heading"
          className="w-full p-3 rounded-lg border-2 border-transparent focus:outline-none text-[#304674] font-bold bg-[#c6d3e3]"
        />
        <textarea
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          className="w-full p-3 rounded-lg border-2 border-transparent focus:outline-none text-[#304674] font-medium bg-[#c6d3e3] h-28 resize-none"
          placeholder='Enter the details of the task'
        />
        <button
          type='submit'
          className="w-full py-3 bg-white text-blue-600 font-bold rounded-lg hover:bg-blue-700 hover:text-white transition duration-200"
        >
          Add Task
        </button>
      </form>
    </div>
  )
}

export default Addbar