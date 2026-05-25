import { useState } from 'react';

import { API } from '../../../../services/tasks';

export default function TaskItem({ task }) {
    const [isEditing, setIsEditing] = useState(false);
    const [editData, setEditData] = useState({ ...task });

    const handleSave = async () => {
        const response = await fetch(`${API}/${task.id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(editData)
        });

        if (response.ok) {
            const updatedTask = await response.json();
            onUpdate(updatedTask);
            setIsEditing(false);
        }
    };

    const handleDelete = async () => {
        const response = await fetch(`${API}/${task.id}`, {
            method: 'DELETE'
        });

        if (response.ok) {
            onDelete(task.id); 
        }
    };

    if (isEditing) {
        return (
            <li>
                <input 
                    value={editData.title} 
                    onChange={e => setEditData({...editData, title: e.target.value})} 
                />
                <button onClick={handleSave}>Save</button>
                <button onClick={() => setIsEditing(false)}>Cancel</button>
            </li>
        );
    }

  return (
      <li>
        <h3>{task.title}</h3>
        <p>Tags: {task.tags.join(', ')}</p>
        <p>Assignee: {task.assignee.name} ({task.assignee.level})</p>
          
        <button onClick={() => setIsEditing(true)}>Edit</button>
        <button onClick={handleDelete}>Delete</button>
    </li>
  );
}