import React from 'react'
import { useTask } from '../context/TaskContext'
import { useAuth } from '../context/AuthContext'

const StatCard = ({ label, value, color, icon, gradient }) => (
    <div className={`relative flex-1 min-w-[140px] p-5 rounded-2xl border overflow-hidden ${gradient}`}>
        <div className='absolute -right-4 -top-4 w-20 h-20 rounded-full opacity-10 blur-xl' style={{ background: color }}></div>
        <div className='flex items-start justify-between'>
            <div>
                <p className='text-xs font-semibold text-white/60 uppercase tracking-wider mb-2'>{label}</p>
                <p className='text-4xl font-black text-white'>{value}</p>
            </div>
            <span className='text-2xl'>{icon}</span>
        </div>
    </div>
)

const TaskListNumber = () => {
    const { getTaskStats } = useTask()
    const { user } = useAuth()

    const stats = getTaskStats(user?.id)

    const cards = [
        {
            label: 'New Tasks',
            value: stats.newTask,
            color: '#3b82f6',
            icon: '📋',
            gradient: 'bg-blue-500/10 border-blue-500/20',
        },
        {
            label: 'In Progress',
            value: stats.active,
            color: '#f59e0b',
            icon: '⚡',
            gradient: 'bg-amber-500/10 border-amber-500/20',
        },
        {
            label: 'Completed',
            value: stats.completed,
            color: '#10b981',
            icon: '✅',
            gradient: 'bg-emerald-500/10 border-emerald-500/20',
        },
        {
            label: 'Failed',
            value: stats.failed,
            color: '#ef4444',
            icon: '❌',
            gradient: 'bg-red-500/10 border-red-500/20',
        },
    ]

    return (
        <div className='flex flex-wrap gap-4 mt-6'>
            {cards.map((card) => (
                <StatCard key={card.label} {...card} />
            ))}
        </div>
    )
}

export default TaskListNumber