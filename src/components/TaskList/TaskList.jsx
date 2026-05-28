import React from 'react'
import { useTask } from '../../context/TaskContext'
import { useAuth } from '../../context/AuthContext'
import NewTask from './NewTask'
import AcceptTask from './AcceptTask'
import CompleteTask from './CompleteTask'
import FailedTask from './FailedTask'

const TaskList = ({ hideHeader }) => {
    const { getMyTasks } = useTask()
    const { user } = useAuth()
    const tasks = getMyTasks()

    if (!tasks || tasks.length === 0) return null

    return (
        <div>
            {!hideHeader && (
                <div className='flex items-center justify-between mb-4'>
                    <h2 className='text-white font-bold text-lg'>My Tasks
                        <span className='ml-2 text-sm font-normal text-zinc-500'>({tasks.length})</span>
                    </h2>
                </div>
            )}
            <div
                id='tasklist'
                className='w-full overflow-x-auto pb-3 flex flex-nowrap gap-4 items-stretch'
                style={{ scrollbarWidth: 'thin', scrollbarColor: '#374151 transparent' }}
            >
                {tasks.map((task) => {
                    if (task.newTask) return <NewTask key={task.id} task={task} />
                    if (task.active) return <AcceptTask key={task.id} task={task} />
                    if (task.completed) return <CompleteTask key={task.id} task={task} />
                    if (task.failed) return <FailedTask key={task.id} task={task} />
                    return null
                })}
            </div>
        </div>
    )
}

export default TaskList