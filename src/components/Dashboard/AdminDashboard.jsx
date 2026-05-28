import React from 'react'
import Header from '../../other/Header'
import CreateTask from '../../other/CreateTask'
import AllTask from '../../other/AllTask'
import { useTask } from '../../context/TaskContext'

const AdminDashboard = () => {
    const { getAllTasks, employees } = useTask()
    const allTasks = getAllTasks()

    const totalNew = allTasks.filter(t => t.newTask).length
    const totalActive = allTasks.filter(t => t.active).length
    const totalCompleted = allTasks.filter(t => t.completed).length
    const totalFailed = allTasks.filter(t => t.failed).length

    const stats = [
        { label: 'Total Employees', value: employees.length, icon: '👥', gradient: 'from-violet-500/20 to-violet-500/5', border: 'border-violet-500/20' },
        { label: 'Total Tasks', value: allTasks.length, icon: '📋', gradient: 'from-zinc-700/40 to-zinc-700/5', border: 'border-zinc-700/40' },
        { label: 'In Progress', value: totalActive, icon: '⚡', gradient: 'from-amber-500/20 to-amber-500/5', border: 'border-amber-500/20' },
        { label: 'Completed', value: totalCompleted, icon: '✅', gradient: 'from-emerald-500/20 to-emerald-500/5', border: 'border-emerald-500/20' },
    ]

    return (
        <div className='min-h-screen w-full bg-zinc-950 relative overflow-x-hidden'>
            {/* Background glow */}
            <div className='fixed -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-emerald-500/5 blur-[160px] pointer-events-none'></div>
            <div className='fixed -bottom-40 -left-40 w-[400px] h-[400px] rounded-full bg-violet-500/5 blur-[140px] pointer-events-none'></div>

            <div className='relative max-w-7xl mx-auto px-6 py-8'>
                <Header />

                {/* Admin Stats */}
                <div className='grid grid-cols-2 md:grid-cols-4 gap-4 mb-2'>
                    {stats.map((s) => (
                        <div key={s.label} className={`relative p-5 rounded-2xl border bg-gradient-to-br ${s.gradient} ${s.border} overflow-hidden`}>
                            <div className='flex items-center justify-between'>
                                <div>
                                    <p className='text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-1'>{s.label}</p>
                                    <p className='text-3xl font-black text-white'>{s.value}</p>
                                </div>
                                <span className='text-3xl opacity-80'>{s.icon}</span>
                            </div>
                        </div>
                    ))}
                </div>

                <CreateTask />
                <AllTask />
            </div>
        </div>
    )
}

export default AdminDashboard