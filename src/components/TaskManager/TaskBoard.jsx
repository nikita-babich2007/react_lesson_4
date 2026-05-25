import { useState, use } from 'react';

import { promiseTasks } from '../../services/tasks.js';
import TaskForm from './TaskForm';
import TaskList from './TaskList/TaskList';

export default function TaskBoard() {
    const initialTasks = use(promiseTasks);
    const [localTasks, setLocalTasks] = useState(initialTasks);

    return (
        <div className="task-board">
            <TaskForm onAdd={(newTask) => setLocalTasks(prev => [...prev, newTask])} />
            <TaskList tasks={localTasks} onUpdate={(updatedTask) => {
                setLocalTasks(prev => prev.map(t => t.id === updatedTask.id ? updatedTask : t));
            }} onDelete={(deletedTask) => {
                setLocalTasks(prev => prev.filter(t => t.id !== deletedTask.id));
            }} />
        </div>
    );
}