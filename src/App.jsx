import React from 'react'
import { AuthProvider, useAuth } from './context/AuthContext'
import { TaskProvider } from './context/TaskContext'
import Login from './components/Auth/Login'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'

const AppContent = () => {
    const { user, userRole, isLoading } = useAuth()

    if (isLoading) {
        return (
            <div className='flex h-screen w-screen items-center justify-center bg-zinc-950'>
                <div className='flex flex-col items-center gap-4'>
                    <div className='w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-600 to-emerald-400 flex items-center justify-center shadow-lg shadow-emerald-500/30 animate-pulse'>
                        <svg className="w-6 h-6 text-zinc-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                    </div>
                    <p className='text-zinc-400 text-sm'>Loading EMS...</p>
                </div>
            </div>
        )
    }

    if (!user) return <Login />

    return (
        <TaskProvider>
            {userRole === 'admin' ? <AdminDashboard /> : <EmployeeDashboard />}
        </TaskProvider>
    )
}

const App = () => {
    return (
        <AuthProvider>
            <AppContent />
        </AuthProvider>
    )
}

export default App