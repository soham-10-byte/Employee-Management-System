import React, { useState } from 'react'
import { useAuth } from '../../context/AuthContext'

const Login = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const { login } = useAuth()

    const submitHandler = async (e) => {
        e.preventDefault()
        setError('')
        setLoading(true)
        await new Promise(r => setTimeout(r, 600)) // simulate network
        const result = login(email, password)
        setLoading(false)
        if (!result.success) {
            setError('Invalid email or password. Please try again.')
        }
    }

    return (
        <div className='relative flex h-screen w-screen items-center justify-center bg-zinc-950 overflow-hidden text-white font-sans'>
            {/* Ambient Background Glows */}
            <div className='absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-emerald-500/8 blur-[140px] pointer-events-none animate-pulse-slow'></div>
            <div className='absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full bg-emerald-500/8 blur-[140px] pointer-events-none animate-pulse-slow'></div>
            <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-emerald-500/3 blur-[180px] pointer-events-none'></div>

            {/* Glowing Grid Background Pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20 pointer-events-none"></div>

            {/* Login Card */}
            <div className='relative w-full max-w-md px-8 py-10 mx-4 backdrop-blur-xl bg-zinc-900/60 border border-zinc-800/80 rounded-2xl shadow-2xl transition-all duration-300 hover:border-zinc-700/50 hover:shadow-emerald-500/5'>
                {/* Brand */}
                <div className='flex flex-col items-center mb-8'>
                    <div className='w-14 h-14 rounded-2xl bg-gradient-to-tr from-emerald-600 to-emerald-400 flex items-center justify-center shadow-lg shadow-emerald-500/30 mb-5 relative'>
                        <div className='absolute inset-0 rounded-2xl bg-emerald-400/20 animate-ping opacity-50'></div>
                        <svg className="w-7 h-7 text-zinc-950 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                    </div>
                    <h1 className='text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent'>
                        Welcome Back
                    </h1>
                    <p className='text-zinc-400 text-sm mt-2 text-center'>
                        Sign in to the Employee Management System
                    </p>
                </div>

                {/* Demo credentials */}
                <div className='mb-6 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-300 space-y-1'>
                    <p className='font-semibold text-emerald-400 mb-1.5'>Demo Credentials</p>
                    <p><span className='text-zinc-400'>Admin:</span> admin@ems.com / admin123</p>
                    <p><span className='text-zinc-400'>Employee:</span> aryan@ems.com / aryan123</p>
                </div>

                {/* Error */}
                {error && (
                    <div className='mb-5 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-400 flex items-center gap-2'>
                        <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {error}
                    </div>
                )}

                {/* Form */}
                <form onSubmit={submitHandler} className='flex flex-col gap-5'>
                    {/* Email */}
                    <div className='flex flex-col gap-1.5'>
                        <label className='text-xs font-semibold text-zinc-400 uppercase tracking-wider pl-1'>
                            Email Address
                        </label>
                        <div className='relative'>
                            <span className='absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-zinc-500'>
                                <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                            </span>
                            <input
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                type="email"
                                placeholder='Enter your email'
                                className='w-full pl-11 pr-4 py-3 bg-zinc-950/60 border border-zinc-800 rounded-xl text-white placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all duration-200 text-sm'
                            />
                        </div>
                    </div>

                    {/* Password */}
                    <div className='flex flex-col gap-1.5'>
                        <label className='text-xs font-semibold text-zinc-400 uppercase tracking-wider pl-1'>
                            Password
                        </label>
                        <div className='relative'>
                            <span className='absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-zinc-500'>
                                <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                </svg>
                            </span>
                            <input
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                type="password"
                                placeholder='Enter your password'
                                className='w-full pl-11 pr-4 py-3 bg-zinc-950/60 border border-zinc-800 rounded-xl text-white placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all duration-200 text-sm'
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className='w-full mt-1 py-3 px-4 bg-emerald-500 hover:bg-emerald-400 active:scale-[0.99] text-zinc-950 font-bold rounded-xl shadow-lg shadow-emerald-500/10 hover:shadow-emerald-500/30 transition-all duration-200 cursor-pointer text-center disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2'
                    >
                        {loading ? (
                            <>
                                <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
                                </svg>
                                Signing in...
                            </>
                        ) : 'Sign In'}
                    </button>
                </form>

                {/* Footer */}
                <div className='mt-8 flex items-center justify-center gap-1.5 text-zinc-600 text-xs tracking-wider uppercase font-semibold'>
                    <svg className="w-3.5 h-3.5 text-zinc-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    Secure Portal Connection
                </div>
            </div>
        </div>
    )
}

export default Login