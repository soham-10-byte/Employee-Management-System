import React, { useState } from 'react'
import { useTask } from '../context/TaskContext'

const initialForm = {
    title: '',
    description: '',
    date: '',
    assignTo: '',
    category: '',
    priority: 'Medium',
}

const categories = ['Design', 'Development', 'DevOps', 'Testing', 'Marketing', 'Management']
const priorities = ['Low', 'Medium', 'High']

const CreateTask = () => {
    const [form, setForm] = useState(initialForm)
    const [success, setSuccess] = useState(false)
    const [error, setError] = useState('')
    const { createTask, employees } = useTask()

    const handleChange = (e) => {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
        setSuccess(false)
        setError('')
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!form.title || !form.description || !form.date || !form.assignTo || !form.category) {
            setError('Please fill in all fields.')
            return
        }

        // Check if employee exists
        const emp = employees.find(
            (e) => e.firstName.toLowerCase() === form.assignTo.toLowerCase() ||
                   e.email.toLowerCase() === form.assignTo.toLowerCase()
        )
        if (!emp) {
            setError(`No employee found with name or email "${form.assignTo}". Try: ${employees.map(e => e.firstName).join(', ')}`)
            return
        }

        createTask(form)
        setForm(initialForm)
        setSuccess(true)
        setTimeout(() => setSuccess(false), 3000)
    }

    return (
        <section className='mt-8'>
            <div className='flex items-center gap-3 mb-6'>
                <div className='w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400'>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                    </svg>
                </div>
                <h2 className='text-white font-bold text-xl'>Create New Task</h2>
            </div>

            <div className='bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6 backdrop-blur-sm'>
                {/* Success / Error */}
                {success && (
                    <div className='mb-5 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm flex items-center gap-2'>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                        Task created and assigned successfully!
                    </div>
                )}
                {error && (
                    <div className='mb-5 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm flex items-center gap-2'>
                        <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                    {/* Left Column */}
                    <div className='flex flex-col gap-5'>
                        {/* Task Title */}
                        <div className='flex flex-col gap-1.5'>
                            <label className='text-xs font-semibold text-zinc-400 uppercase tracking-wider'>Task Title</label>
                            <input
                                name='title'
                                value={form.title}
                                onChange={handleChange}
                                type="text"
                                placeholder='e.g. Redesign the landing page'
                                className='w-full px-4 py-3 bg-zinc-950/60 border border-zinc-800 rounded-xl placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-white text-sm transition-all'
                            />
                        </div>

                        {/* Assign To */}
                        <div className='flex flex-col gap-1.5'>
                            <label className='text-xs font-semibold text-zinc-400 uppercase tracking-wider'>Assign To</label>
                            <div className='relative'>
                                <input
                                    name='assignTo'
                                    value={form.assignTo}
                                    onChange={handleChange}
                                    type="text"
                                    list='employee-list'
                                    placeholder='Employee name or email'
                                    className='w-full px-4 py-3 bg-zinc-950/60 border border-zinc-800 rounded-xl placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-white text-sm transition-all'
                                />
                                <datalist id='employee-list'>
                                    {employees.map(emp => (
                                        <option key={emp.id} value={emp.firstName}>{emp.firstName} {emp.lastName} — {emp.email}</option>
                                    ))}
                                </datalist>
                            </div>
                            <p className='text-xs text-zinc-600'>Available: {employees.map(e => e.firstName).join(', ')}</p>
                        </div>

                        {/* Date */}
                        <div className='flex flex-col gap-1.5'>
                            <label className='text-xs font-semibold text-zinc-400 uppercase tracking-wider'>Due Date</label>
                            <input
                                name='date'
                                value={form.date}
                                onChange={handleChange}
                                type="date"
                                className='w-full px-4 py-3 bg-zinc-950/60 border border-zinc-800 rounded-xl text-zinc-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-sm transition-all'
                            />
                        </div>

                        {/* Category & Priority */}
                        <div className='grid grid-cols-2 gap-4'>
                            <div className='flex flex-col gap-1.5'>
                                <label className='text-xs font-semibold text-zinc-400 uppercase tracking-wider'>Category</label>
                                <select
                                    name='category'
                                    value={form.category}
                                    onChange={handleChange}
                                    className='w-full px-4 py-3 bg-zinc-950/60 border border-zinc-800 rounded-xl text-zinc-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-sm transition-all appearance-none cursor-pointer'
                                >
                                    <option value=''>Select...</option>
                                    {categories.map(c => <option key={c} value={c}>{c}</option>)}
                                </select>
                            </div>
                            <div className='flex flex-col gap-1.5'>
                                <label className='text-xs font-semibold text-zinc-400 uppercase tracking-wider'>Priority</label>
                                <select
                                    name='priority'
                                    value={form.priority}
                                    onChange={handleChange}
                                    className='w-full px-4 py-3 bg-zinc-950/60 border border-zinc-800 rounded-xl text-zinc-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-sm transition-all appearance-none cursor-pointer'
                                >
                                    {priorities.map(p => <option key={p} value={p}>{p}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Right Column */}
                    <div className='flex flex-col gap-5'>
                        {/* Description */}
                        <div className='flex flex-col gap-1.5 flex-1'>
                            <label className='text-xs font-semibold text-zinc-400 uppercase tracking-wider'>Description</label>
                            <textarea
                                name='description'
                                value={form.description}
                                onChange={handleChange}
                                rows="8"
                                placeholder='Describe the task in detail...'
                                className='w-full px-4 py-3 bg-zinc-950/60 border border-zinc-800 rounded-xl placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-white text-sm resize-none transition-all flex-1'
                            />
                            <p className='text-xs text-zinc-600 text-right'>{form.description.length}/500</p>
                        </div>

                        {/* Submit */}
                        <button
                            type='submit'
                            className='w-full py-3.5 bg-emerald-500 hover:bg-emerald-400 active:scale-[0.99] text-zinc-950 font-bold rounded-xl shadow-lg shadow-emerald-500/10 hover:shadow-emerald-500/25 transition-all duration-200 cursor-pointer flex items-center justify-center gap-2'
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
                            </svg>
                            Create & Assign Task
                        </button>
                    </div>
                </form>
            </div>
        </section>
    )
}

export default CreateTask