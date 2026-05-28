import React from 'react'

const categoryIcons = {
    Design: '🎨',
    Development: '💻',
    DevOps: '⚙️',
    Testing: '🧪',
    Marketing: '📢',
    Management: '📋',
}

const CompleteTask = ({ task }) => {
    return (
        <div className='relative min-w-[300px] max-w-[300px] bg-zinc-900/60 border border-emerald-500/20 rounded-2xl p-5 flex-shrink-0 flex flex-col gap-3 opacity-85 hover:opacity-100 transition-all duration-300 group'>
            {/* Status Badge */}
            <div className='flex items-center justify-between'>
                <span className='text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center gap-1.5'>
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                    </svg>
                    Completed
                </span>
                <span className='text-xs text-zinc-500'>Done</span>
            </div>

            {/* Title */}
            <h3 className='text-zinc-300 font-bold text-base leading-snug line-through decoration-zinc-600'>
                {task.title}
            </h3>

            {/* Description */}
            <p className='text-zinc-500 text-sm leading-relaxed line-clamp-3 flex-1'>
                {task.description}
            </p>

            {/* Meta */}
            <div className='flex items-center justify-between text-xs text-zinc-600 pt-1 border-t border-zinc-800'>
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

            {/* Status footer */}
            <div className='w-full py-2.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 rounded-xl text-xs font-semibold text-center'>
                🎉 Task Completed
            </div>
        </div>
    )
}

export default CompleteTask
