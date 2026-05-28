import React from 'react'
import { useTask } from '../../context/TaskContext'

const priorityColors = {
    High: 'bg-red-500/15 text-red-400 border-red-500/30',
    Medium: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
    Low: 'bg-blue-500/15 text-blue-400 border-blue-500/30',
}

const categoryIcons = {
    Design: '🎨',
    Development: '💻',
    DevOps: '⚙️',
    Testing: '🧪',
    Marketing: '📢',
    Management: '📋',
}

const AcceptTask = ({ task }) => {
    const { updateTaskStatus } = useTask()

    return (
        <div className='relative min-w-[300px] max-w-[300px] bg-zinc-900 border border-amber-500/20 rounded-2xl p-5 flex-shrink-0 flex flex-col gap-3 hover:border-amber-500/40 transition-all duration-300 group'>
            {/* Status Badge */}
            <div className='flex items-center justify-between'>
                <span className='text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-400 border border-amber-500/30 flex items-center gap-1.5'>
                    <span className='w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse'></span>
                    In Progress
                </span>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${priorityColors[task.priority] || priorityColors.Medium}`}>
                    {task.priority}
                </span>
            </div>

            {/* Title */}
            <h3 className='text-white font-bold text-base leading-snug group-hover:text-amber-300 transition-colors duration-200'>
                {task.title}
            </h3>

            {/* Description */}
            <p className='text-zinc-400 text-sm leading-relaxed line-clamp-3 flex-1'>
                {task.description}
            </p>

            {/* Meta */}
            <div className='flex items-center justify-between text-xs text-zinc-500 pt-1 border-t border-zinc-800'>
                <span className='flex items-center gap-1'>
                    {categoryIcons[task.category] || '📌'} {task.category}
                </span>
                <span className='flex items-center gap-1'>
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    {task.date}
                </span>
            </div>

            {/* Actions */}
            <div className='flex gap-2'>
                <button
                    onClick={() => updateTaskStatus(task.id, 'complete')}
                    className='flex-1 py-2.5 bg-emerald-500/15 hover:bg-emerald-500 border border-emerald-500/30 hover:border-emerald-500 text-emerald-400 hover:text-zinc-900 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer'
                >
                    ✓ Complete
                </button>
                <button
                    onClick={() => updateTaskStatus(task.id, 'fail')}
                    className='flex-1 py-2.5 bg-red-500/15 hover:bg-red-500 border border-red-500/30 hover:border-red-500 text-red-400 hover:text-white rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer'
                >
                    ✕ Failed
                </button>
            </div>
        </div>
    )
}

export default AcceptTask
