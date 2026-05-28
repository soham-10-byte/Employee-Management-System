import React from 'react'
import { useAuth } from '../context/AuthContext'

const Header = ({ title }) => {
    const { user, userRole, logout } = useAuth()

    const initials = userRole === 'admin'
        ? 'AD'
        : user?.avatar || `${user?.firstName?.[0] || ''}${user?.lastName?.[0] || ''}`

    const displayName = userRole === 'admin'
        ? 'Administrator'
        : `${user?.firstName || ''} ${user?.lastName || ''}`

    const role = user?.role || 'Administrator'

    const now = new Date()
    const timeStr = now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
    const dateStr = now.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })

    return (
        <header className='flex justify-between items-center mb-8'>
            {/* Left: Greeting */}
            <div>
                <p className='text-zinc-500 text-sm font-medium mb-0.5'>{dateStr} · {timeStr}</p>
                <h1 className='text-2xl font-bold text-white'>
                    {title || (userRole === 'admin' ? '👋 Welcome back,' : '👋 Hey,')}
                    {' '}
                    <span className='bg-gradient-to-r from-emerald-400 to-emerald-300 bg-clip-text text-transparent'>
                        {userRole === 'admin' ? 'Admin' : user?.firstName}
                    </span>
                </h1>
                <p className='text-zinc-500 text-sm mt-0.5'>
                    {userRole === 'admin'
                        ? 'Manage your team and assign tasks below.'
                        : 'Here are your tasks for today.'}
                </p>
            </div>

            {/* Right: User info + logout */}
            <div className='flex items-center gap-4'>
                <div className='text-right hidden sm:block'>
                    <p className='text-white font-semibold text-sm'>{displayName}</p>
                    <p className='text-zinc-500 text-xs'>{role}</p>
                </div>

                {/* Avatar */}
                <div className='w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-emerald-400 flex items-center justify-center text-zinc-900 font-black text-sm shadow-lg shadow-emerald-500/20'>
                    {initials}
                </div>

                <button
                    onClick={logout}
                    className='flex items-center gap-2 px-4 py-2 bg-zinc-800/80 hover:bg-red-500/15 border border-zinc-700/60 hover:border-red-500/40 text-zinc-400 hover:text-red-400 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer'
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                    Logout
                </button>
            </div>
        </header>
    )
}

export default Header