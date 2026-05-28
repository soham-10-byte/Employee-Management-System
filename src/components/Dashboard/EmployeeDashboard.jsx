import React, { useState } from 'react'
import Header from '../../other/Header'
import TaskListNumber from '../../other/TaskListNumber'
import TaskList from '../TaskList/TaskList'
import AddTaskModal from '../TaskList/AddTaskModal'
import { useAuth } from '../../context/AuthContext'
import { useTask } from '../../context/TaskContext'

const EmployeeDashboard = () => {
    const { user } = useAuth()
    const { getMyTasks } = useTask()
    const [modalOpen, setModalOpen] = useState(false)

    const tasks = getMyTasks()
    const completedCount = tasks.filter(t => t.completed).length
    const totalCount = tasks.length
    const progressPct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0

    return (
        <div className='min-h-screen w-full bg-zinc-950 relative overflow-x-hidden'>
            {/* Background glows */}
            <div className='fixed -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-emerald-500/5 blur-[160px] pointer-events-none'></div>
            <div className='fixed -bottom-40 -left-40 w-[400px] h-[400px] rounded-full bg-blue-500/5 blur-[140px] pointer-events-none'></div>

            <div className='relative max-w-6xl mx-auto px-6 py-8'>
                <Header />

                {/* Progress Banner */}
                {totalCount > 0 && (
                    <div className='mb-6 p-5 rounded-2xl bg-gradient-to-r from-emerald-500/10 to-emerald-500/5 border border-emerald-500/20'>
                        <div className='flex items-center justify-between mb-3'>
                            <div>
                                <p className='text-white font-semibold text-sm'>Overall Progress</p>
                                <p className='text-zinc-400 text-xs mt-0.5'>{completedCount} of {totalCount} tasks completed</p>
                            </div>
                            <span className='text-2xl font-black text-emerald-400'>{progressPct}%</span>
                        </div>
                        <div className='w-full h-2 bg-zinc-800 rounded-full overflow-hidden'>
                            <div
                                className='h-full bg-gradient-to-r from-emerald-600 to-emerald-400 rounded-full transition-all duration-700'
                                style={{ width: `${progressPct}%` }}
                            ></div>
                        </div>
                    </div>
                )}

                <TaskListNumber />

                {/* Tasks Section Header with Add Button */}
                <div className='mt-8 flex items-center justify-between mb-4'>
                    <div>
                        <h2 className='text-white font-bold text-xl'>My Tasks
                            <span className='ml-2 text-sm font-normal text-zinc-500'>({tasks.length})</span>
                        </h2>
                        <p className='text-zinc-600 text-xs mt-0.5'>Manage and track your work</p>
                    </div>

                    {/* Add Task Button */}
                    <button
                        onClick={() => setModalOpen(true)}
                        className='flex items-center gap-2 px-4 py-2.5 bg-emerald-500 hover:bg-emerald-400 active:scale-[0.98] text-zinc-900 font-bold rounded-xl shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/30 transition-all duration-200 cursor-pointer text-sm'
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
                        </svg>
                        Add Task
                    </button>
                </div>

                {/* Task Cards */}
                {tasks.length === 0 ? (
                    <div className='flex flex-col items-center justify-center py-20 text-center'>
                        <div
                            onClick={() => setModalOpen(true)}
                            className='w-20 h-20 rounded-2xl bg-zinc-800/80 border-2 border-dashed border-zinc-700 hover:border-emerald-500/50 hover:bg-emerald-500/5 flex items-center justify-center text-4xl mb-4 cursor-pointer transition-all duration-200 group'
                        >
                            <span className='group-hover:scale-110 transition-transform duration-200'>➕</span>
                        </div>
                        <p className='text-zinc-400 font-semibold text-base'>No tasks yet</p>
                        <p className='text-zinc-600 text-sm mt-1'>Click <span className='text-emerald-400 font-medium cursor-pointer' onClick={() => setModalOpen(true)}>Add Task</span> to get started</p>
                    </div>
                ) : (
                    <TaskList hideHeader />
                )}
            </div>

            {/* Add Task Modal */}
            <AddTaskModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />

            {/* Floating Action Button (mobile) */}
            <button
                onClick={() => setModalOpen(true)}
                className='fixed bottom-6 right-6 w-14 h-14 bg-emerald-500 hover:bg-emerald-400 rounded-2xl shadow-xl shadow-emerald-500/30 flex items-center justify-center text-zinc-900 transition-all duration-200 active:scale-95 cursor-pointer sm:hidden z-30'
                title='Add Task'
            >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
                </svg>
            </button>
        </div>
    )
}

export default EmployeeDashboard