import React, { useState } from 'react'
import { useTask } from '../context/TaskContext'

const statusConfig = {
    newTask: { label: 'New', color: 'bg-blue-500/15 text-blue-400 border-blue-500/30' },
    active: { label: 'In Progress', color: 'bg-amber-500/15 text-amber-400 border-amber-500/30' },
    completed: { label: 'Completed', color: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30' },
    failed: { label: 'Failed', color: 'bg-red-500/15 text-red-400 border-red-500/30' },
}

const priorityDot = {
    High: 'bg-red-400',
    Medium: 'bg-amber-400',
    Low: 'bg-blue-400',
}

const getTaskStatus = (task) => {
    if (task.newTask) return 'newTask'
    if (task.active) return 'active'
    if (task.completed) return 'completed'
    if (task.failed) return 'failed'
    return 'newTask'
}

const AllTask = () => {
    const { getAllTasks, deleteTask, employees } = useTask()
    const [filter, setFilter] = useState('all')
    const [search, setSearch] = useState('')

    const allTasks = getAllTasks()

    const filtered = allTasks.filter((t) => {
        const statusKey = getTaskStatus(t)
        const matchStatus = filter === 'all' || statusKey === filter
        const matchSearch = t.title.toLowerCase().includes(search.toLowerCase()) ||
            t.employeeName.toLowerCase().includes(search.toLowerCase()) ||
            t.category.toLowerCase().includes(search.toLowerCase())
        return matchStatus && matchSearch
    })

    const tabs = [
        { key: 'all', label: 'All', count: allTasks.length },
        { key: 'newTask', label: 'New', count: allTasks.filter(t => t.newTask).length },
        { key: 'active', label: 'In Progress', count: allTasks.filter(t => t.active).length },
        { key: 'completed', label: 'Completed', count: allTasks.filter(t => t.completed).length },
        { key: 'failed', label: 'Failed', count: allTasks.filter(t => t.failed).length },
    ]

    // Employee summary cards
    const empSummary = employees.map(emp => {
        const total = emp.tasks.length
        const completed = emp.tasks.filter(t => t.completed).length
        const active = emp.tasks.filter(t => t.active).length
        const pct = total > 0 ? Math.round((completed / total) * 100) : 0
        return { ...emp, total, completed, active, pct }
    })

    return (
        <section className='mt-8 pb-10'>
            {/* Employee Overview Cards */}
            <div className='flex items-center gap-3 mb-4'>
                <div className='w-8 h-8 rounded-lg bg-zinc-800 border border-zinc-700 flex items-center justify-center text-zinc-400'>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                </div>
                <h2 className='text-white font-bold text-xl'>Team Overview</h2>
            </div>

            <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 mb-8'>
                {empSummary.map(emp => (
                    <div key={emp.id} className='bg-zinc-900/60 border border-zinc-800 rounded-2xl p-4 hover:border-zinc-700 transition-all duration-200'>
                        <div className='flex items-center gap-2 mb-3'>
                            <div className='w-8 h-8 rounded-lg bg-gradient-to-tr from-emerald-600 to-emerald-400 flex items-center justify-center text-zinc-900 font-black text-xs shrink-0'>
                                {emp.avatar}
                            </div>
                            <div className='min-w-0'>
                                <p className='text-white text-xs font-semibold truncate'>{emp.firstName}</p>
                                <p className='text-zinc-500 text-xs truncate'>{emp.role}</p>
                            </div>
                        </div>

                        {/* Progress bar */}
                        <div className='mb-2'>
                            <div className='flex justify-between text-xs text-zinc-500 mb-1'>
                                <span>Progress</span>
                                <span className='text-emerald-400 font-semibold'>{emp.pct}%</span>
                            </div>
                            <div className='w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden'>
                                <div
                                    className='h-full bg-gradient-to-r from-emerald-600 to-emerald-400 rounded-full transition-all duration-500'
                                    style={{ width: `${emp.pct}%` }}
                                ></div>
                            </div>
                        </div>

                        <div className='flex justify-between text-xs text-zinc-500'>
                            <span>{emp.completed}/{emp.total} done</span>
                            {emp.active > 0 && <span className='text-amber-400'>{emp.active} active</span>}
                        </div>
                    </div>
                ))}
            </div>

            {/* All Tasks Table */}
            <div className='flex items-center gap-3 mb-4'>
                <div className='w-8 h-8 rounded-lg bg-zinc-800 border border-zinc-700 flex items-center justify-center text-zinc-400'>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                </div>
                <h2 className='text-white font-bold text-xl'>All Tasks</h2>
            </div>

            <div className='bg-zinc-900/60 border border-zinc-800 rounded-2xl overflow-hidden'>
                {/* Filters */}
                <div className='p-4 border-b border-zinc-800 flex flex-wrap gap-3 items-center justify-between'>
                    {/* Tabs */}
                    <div className='flex gap-1 flex-wrap'>
                        {tabs.map(tab => (
                            <button
                                key={tab.key}
                                onClick={() => setFilter(tab.key)}
                                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 cursor-pointer flex items-center gap-1.5 ${
                                    filter === tab.key
                                        ? 'bg-emerald-500 text-zinc-900'
                                        : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-white'
                                }`}
                            >
                                {tab.label}
                                <span className={`text-xs px-1.5 py-0.5 rounded-full ${filter === tab.key ? 'bg-zinc-900/30 text-zinc-900' : 'bg-zinc-700 text-zinc-400'}`}>
                                    {tab.count}
                                </span>
                            </button>
                        ))}
                    </div>

                    {/* Search */}
                    <div className='relative'>
                        <span className='absolute inset-y-0 left-0 flex items-center pl-3 text-zinc-500'>
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </span>
                        <input
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            placeholder='Search tasks...'
                            className='pl-9 pr-4 py-2 bg-zinc-950/60 border border-zinc-800 rounded-xl text-white placeholder-zinc-600 focus:outline-none focus:border-zinc-600 text-sm w-52 transition-all'
                        />
                    </div>
                </div>

                {/* Table Header */}
                <div className='grid grid-cols-[1fr_1.5fr_1fr_0.8fr_0.8fr_auto] gap-3 px-5 py-3 bg-zinc-950/40 border-b border-zinc-800/60 text-xs font-semibold text-zinc-500 uppercase tracking-wider'>
                    <span>Employee</span>
                    <span>Task</span>
                    <span>Category</span>
                    <span>Due Date</span>
                    <span>Status</span>
                    <span>Action</span>
                </div>

                {/* Task Rows */}
                {filtered.length === 0 ? (
                    <div className='flex flex-col items-center justify-center py-12 text-center'>
                        <p className='text-zinc-500 text-sm'>No tasks found</p>
                    </div>
                ) : (
                    <div className='divide-y divide-zinc-800/60'>
                        {filtered.map((task) => {
                            const statusKey = getTaskStatus(task)
                            const { label, color } = statusConfig[statusKey]
                            return (
                                <div key={task.id} className='grid grid-cols-[1fr_1.5fr_1fr_0.8fr_0.8fr_auto] gap-3 px-5 py-4 items-center hover:bg-zinc-800/20 transition-colors duration-150'>
                                    {/* Employee */}
                                    <div className='flex items-center gap-2 min-w-0'>
                                        <div className='w-7 h-7 rounded-lg bg-gradient-to-tr from-emerald-600 to-emerald-400 flex items-center justify-center text-zinc-900 font-black text-xs shrink-0'>
                                            {task.employeeName.split(' ').map(n => n[0]).join('')}
                                        </div>
                                        <span className='text-white text-sm font-medium truncate'>{task.employeeName}</span>
                                    </div>

                                    {/* Task */}
                                    <div className='min-w-0'>
                                        <p className='text-white text-sm font-medium truncate'>{task.title}</p>
                                        <p className='text-zinc-500 text-xs truncate mt-0.5'>{task.description}</p>
                                    </div>

                                    {/* Category */}
                                    <span className='text-zinc-400 text-sm'>{task.category}</span>

                                    {/* Due Date */}
                                    <span className='text-zinc-400 text-sm'>{task.date}</span>

                                    {/* Status */}
                                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${color}`}>
                                        <span className={`w-1.5 h-1.5 rounded-full ${priorityDot[task.priority] || 'bg-zinc-400'}`}></span>
                                        {label}
                                    </span>

                                    {/* Delete */}
                                    <button
                                        onClick={() => deleteTask(task.employeeId, task.id)}
                                        className='p-2 text-zinc-600 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all duration-150 cursor-pointer'
                                        title='Delete task'
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                        </svg>
                                    </button>
                                </div>
                            )
                        })}
                    </div>
                )}
            </div>
        </section>
    )
}

export default AllTask