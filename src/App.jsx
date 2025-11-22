import React, { useState, useEffect } from 'react'
import './index.css'
import Addbar from './addbar.jsx'
import Tasks from './tacks.jsx'

const App = () => {
  const [tasks, setTasks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('tasks') || '[]')
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks])

  const handleAdd = (task) => {
    const newTask = { id: Date.now(), title: task.title, details: task.details, completed: false }
    setTasks(prev => [newTask, ...prev])
  }

  const handleDelete = (id) => setTasks(prev => prev.filter(t => t.id !== id))

  const handleToggle = (id) => setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t))

  return (
    <div className="min-h-screen w-full bg-[#84cdee] flex flex-col items-center text-white">
      <header className='w-full bg-[#c6d3e3] text-[#304674]'>
        <div className='max-w-6xl mx-auto flex items-center justify-between p-3 sm:p-4'>
          <div className='flex items-center gap-3'>
            <img src='https://thumbs.dreamstime.com/b/businessmen-working-woman-big-target-arrow-goals-objectives-business-grow-plan-goal-setting-concept-white-158161479.jpg' alt='logo' className='w-10 h-10 rounded-md hidden sm:block' />
            <h1 className='text-lg sm:text-xl font-bold'>Your Daily Task Tracker</h1>
          </div>
        </div>
      </header>

      <main className='w-full max-w-6xl mx-auto flex flex-col sm:flex-row gap-6 p-4 sm:p-6 pb-28'>
        <section className="w-full sm:w-1/3 bg-[#50b8e7] p-4 sm:p-8 rounded-lg shadow-2xl flex justify-center items-start">
          <Addbar onAdd={handleAdd} />
        </section>

        <section className='w-full sm:w-2/3 bg-white rounded-lg shadow-2xl p-4 sm:p-6 overflow-auto'>
          <Tasks tasks={tasks} onDelete={handleDelete} onToggle={handleToggle} />
        </section>
      </main>

      <footer className="fixed bottom-0 left-0 right-0 bg-[#c6d3e3] text-blue-900">
        <div className='max-w-6xl mx-auto p-3 flex flex-col sm:flex-row items-center justify-center gap-2'>
          <span className='text-sm font-semibold'>Created by Gururaj Achar</span>
          <div className='flex items-center gap-4'>
            <a href='https://github.com/GururajAchar2008' target='_blank' rel='noreferrer' className='text-sm'>GitHub</a>
            <a href='https://www.linkedin.com/in/gururajachar2008' target="_blank" rel='noreferrer' className='text-sm'>LinkedIn</a>
            <a href='https://gururajachar2008.github.io/Portfolio/' target='_blank' rel='noreferrer' className='text-sm underline'>Contact</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App