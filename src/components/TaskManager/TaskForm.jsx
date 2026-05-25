import { API } from '../../services/tasks';
import { useState } from 'react';

export default function TaskForm({ onAdd }) {
    const [title, setTitle] = useState('');
    const [tags, setTags] = useState(['']);
    const [assigneeName, setAssigneeName] = useState('');
    const [assigneeLevel, setAssigneeLevel] = useState('junior');
    const [isDone, setIsDone] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        const newTaskData = {
            title,
            tags: tags.split(',').map(tag => tag.trim()),
            assignee: { name: assigneeName, level: assigneeLevel },
            isDone
        };

        const response = await fetch(API, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newTaskData)
        });
        
        if (response.ok) {
            const createdTask = await response.json();
            onAdd(createdTask); 

            setTitle('');
            setTags('');
            setAssigneeName('');
            setAssigneeLevel('junior');
            setIsDone(false);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Task title" value={title} onChange={(e) => setTitle(e.target.value)} required />
            <input type="text" placeholder="Tags" value={tags} onChange={(e) => setTags(e.target.value)} />
            <input type="text" placeholder="Assignee name" value={assigneeName} onChange={(e) => setAssigneeName(e.target.value)} required />

            <select value={assigneeLevel} onChange={(e) => setAssigneeLevel(e.target.value)}>
                <option value="junior">Junior</option>
                <option value="middle">Middle</option>
                <option value="senior">Senior</option>
            </select>

            <label>
                <input type="checkbox" checked={isDone} onChange={(e) => setIsDone(e.target.checked)} />
                Done
            </label>
            <button type="submit">Add Task</button>
        </form>
    );
}