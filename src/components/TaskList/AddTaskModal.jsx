import React, { useState, useEffect, useRef } from 'react'
import { useTask } from '../../context/TaskContext'

const categories = ['Design', 'Development', 'DevOps', 'Testing', 'Marketing', 'Management', 'Research', 'Other']
const priorities = ['Low', 'Medium', 'High']

const initialForm = {
    title: '',
    description: '',
    date: '',
    category: '',
    priority: 'Medium',
}

const priorityColors = {
    Low: 'border-blue-500 bg-blue-500/10 text-blue-400',
    Medium: 'border-amber-500 bg-amber-500/10 text-amber-400',
    High: 'border-red-500 bg-red-500/10 text-red-400',
}

const AddTaskModal = ({ isOpen, onClose }) => {
    const [form, setForm] = useState(initialForm)
    const [errors, setErrors] = useState({})
    const [success, setSuccess] = useState(false)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const { addSelfTask } = useTask()
    const titleRef = useRef(null)

    // Focus title input when modal opens
    useEffect(() => {
        if (isOpen) {
            setTimeout(() => titleRef.current?.focus(), 100)
            setForm(initialForm)
            setErrors({})
            setSuccess(false)
        }
    }, [isOpen])

    // Close on Escape
    useEffect(() => {
        const handler = (e) => { if (e.key === 'Escape') onClose() }
        if (isOpen) document.addEventListener('keydown', handler)
        return () => document.removeEventListener('keydown', handler)
    }, [isOpen, onClose])

    const validate = () => {
        const newErrors = {}
        if (!form.title.trim()) newErrors.title = 'Task title is required'
        if (!form.description.trim()) newErrors.description = 'Description is required'
        if (!form.date) newErrors.date = 'Due date is required'
        if (!form.category) newErrors.category = 'Please select a category'
        return newErrors
    }

    const handleChange = (e) => {
        const { name, value } = e.target
        setForm(prev => ({ ...prev, [name]: value }))
        if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        const validationErrors = validate()
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors)
            return
        }

        setIsSubmitting(true)
        await new Promise(r => setTimeout(r, 400))
        addSelfTask(form)
        setIsSubmitting(false)
        setSuccess(true)

        setTimeout(() => {
            onClose()
            setSuccess(false)
        }, 1200)
    }

    if (!isOpen) return null

    return (
        <>
            {/* Backdrop */}
            <div
                className='fixed inset-0 bg-zinc-950/80 backdrop-blur-sm z-40 transition-opacity duration-300'
                onClick={onClose}
            />

            {/* Modal Panel — slides in from right */}
            <div className={`fixed top-0 right-0 h-full w-full max-w-lg bg-zinc-900 border-l border-zinc-800 z-50 flex flex-col shadow-2xl transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>

                {/* Header */}
                <div className='flex items-center justify-between p-6 border-b border-zinc-800'>
                    <div className='flex items-center gap-3'>
                        <div className='w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400'>
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                            </svg>
                        </div>
                        <div>
                            <h2 className='text-white font-bold text-lg leading-tight'>Add New Task</h2>
                            <p className='text-zinc-500 text-xs'>It will be added to your active tasks</p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className='w-8 h-8 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white flex items-center justify-center transition-all duration-150 cursor-pointer'
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Success overlay */}
                {success && (
                    <div className='absolute inset-0 bg-zinc-900/95 flex flex-col items-center justify-center z-10 rounded-none'>
                        <div className='w-16 h-16 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center mb-4'>
                            <svg className="w-8 h-8 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                        <p className='text-white font-bold text-xl'>Task Added!</p>
                        <p className='text-zinc-400 text-sm mt-1'>Your task is now in progress</p>
                    </div>
                )}

                {/* Form */}
                <form onSubmit={handleSubmit} className='flex-1 overflow-y-auto p-6 flex flex-col gap-5'>

                    {/* Title */}
                    <div className='flex flex-col gap-1.5'>
                        <label className='text-xs font-semibold text-zinc-400 uppercase tracking-wider'>
                            Task Title <span className='text-red-400'>*</span>
                        </label>
                        <input
                            ref={titleRef}
                            name='title'
                            value={form.title}
                            onChange={handleChange}
                            type="text"
                            placeholder='What needs to be done?'
                            className={`w-full px-4 py-3 bg-zinc-950/60 border rounded-xl placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-white text-sm transition-all ${errors.title ? 'border-red-500/60 bg-red-500/5' : 'border-zinc-800'}`}
                        />
                        {errors.title && (
                            <p className='text-red-400 text-xs flex items-center gap-1'>
                                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
                                {errors.title}
                            </p>
                        )}
                    </div>

                    {/* Description */}
                    <div className='flex flex-col gap-1.5'>
                        <label className='text-xs font-semibold text-zinc-400 uppercase tracking-wider'>
                            Description <span className='text-red-400'>*</span>
                        </label>
                        <textarea
                            name='description'
                            value={form.description}
                            onChange={handleChange}
                            rows={4}
                            placeholder='Describe what this task involves...'
                            className={`w-full px-4 py-3 bg-zinc-950/60 border rounded-xl placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-white text-sm resize-none transition-all ${errors.description ? 'border-red-500/60 bg-red-500/5' : 'border-zinc-800'}`}
                        />
                        <div className='flex justify-between'>
                            {errors.description ? (
                                <p className='text-red-400 text-xs flex items-center gap-1'>
                                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
                                    {errors.description}
                                </p>
                            ) : <span />}
                            <p className='text-zinc-600 text-xs'>{form.description.length}/500</p>
                        </div>
                    </div>

                    {/* Due Date */}
                    <div className='flex flex-col gap-1.5'>
                        <label className='text-xs font-semibold text-zinc-400 uppercase tracking-wider'>
                            Due Date <span className='text-red-400'>*</span>
                        </label>
                        <input
                            name='date'
                            value={form.date}
                            onChange={handleChange}
                            type="date"
                            min={new Date().toISOString().split('T')[0]}
                            className={`w-full px-4 py-3 bg-zinc-950/60 border rounded-xl text-zinc-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-sm transition-all ${errors.date ? 'border-red-500/60 bg-red-500/5' : 'border-zinc-800'}`}
                        />
                        {errors.date && (
                            <p className='text-red-400 text-xs flex items-center gap-1'>
                                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
                                {errors.date}
                            </p>
                        )}
                    </div>

                    {/* Category */}
                    <div className='flex flex-col gap-1.5'>
                        <label className='text-xs font-semibold text-zinc-400 uppercase tracking-wider'>
                            Category <span className='text-red-400'>*</span>
                        </label>
                        <div className='flex flex-wrap gap-2'>
                            {categories.map(cat => (
                                <button
                                    key={cat}
                                    type='button'
                                    onClick={() => {
                                        setForm(prev => ({ ...prev, category: cat }))
                                        if (errors.category) setErrors(prev => ({ ...prev, category: '' }))
                                    }}
                                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all duration-150 cursor-pointer ${
                                        form.category === cat
                                            ? 'bg-emerald-500 border-emerald-500 text-zinc-900 font-bold'
                                            : 'bg-zinc-800/60 border-zinc-700 text-zinc-400 hover:border-zinc-500 hover:text-zinc-200'
                                    }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                        {errors.category && (
                            <p className='text-red-400 text-xs flex items-center gap-1'>
                                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
                                {errors.category}
                            </p>
                        )}
                    </div>

                    {/* Priority */}
                    <div className='flex flex-col gap-1.5'>
                        <label className='text-xs font-semibold text-zinc-400 uppercase tracking-wider'>Priority</label>
                        <div className='flex gap-2'>
                            {priorities.map(p => (
                                <button
                                    key={p}
                                    type='button'
                                    onClick={() => setForm(prev => ({ ...prev, priority: p }))}
                                    className={`flex-1 py-2.5 rounded-xl text-xs font-bold border transition-all duration-150 cursor-pointer ${
                                        form.priority === p
                                            ? priorityColors[p]
                                            : 'bg-zinc-800/60 border-zinc-700 text-zinc-500 hover:border-zinc-600 hover:text-zinc-300'
                                    }`}
                                >
                                    {p === 'Low' && '🔵 '}
                                    {p === 'Medium' && '🟡 '}
                                    {p === 'High' && '🔴 '}
                                    {p}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Preview card */}
                    {form.title && (
                        <div className='mt-2 p-4 rounded-xl bg-zinc-800/40 border border-zinc-700/50'>
                            <p className='text-zinc-500 text-xs uppercase tracking-wider mb-2 font-semibold'>Preview</p>
                            <p className='text-white text-sm font-semibold'>{form.title}</p>
                            {form.category && (
                                <span className='inline-block mt-1.5 text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-md'>
                                    {form.category}
                                </span>
                            )}
                            {form.date && (
                                <p className='text-zinc-500 text-xs mt-2'>Due: {form.date}</p>
                            )}
                        </div>
                    )}
                </form>

                {/* Footer Actions */}
                <div className='p-6 border-t border-zinc-800 flex gap-3'>
                    <button
                        type='button'
                        onClick={onClose}
                        className='flex-1 py-3 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white rounded-xl text-sm font-semibold transition-all duration-150 cursor-pointer'
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSubmit}
                        disabled={isSubmitting}
                        className='flex-2 w-full py-3 bg-emerald-500 hover:bg-emerald-400 active:scale-[0.99] text-zinc-900 font-bold rounded-xl shadow-lg shadow-emerald-500/10 hover:shadow-emerald-500/25 transition-all duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-sm'
                    >
                        {isSubmitting ? (
                            <>
                                <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
                                </svg>
                                Adding...
                            </>
                        ) : (
                            <>
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
                                </svg>
                                Add Task
                            </>
                        )}
                    </button>
                </div>
            </div>
        </>
    )
}

export default AddTaskModal
