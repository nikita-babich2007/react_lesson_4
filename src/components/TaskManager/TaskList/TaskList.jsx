import TaskItem from './TaskItem/TaskItem';

export default function TaskList({ tasks, onUpdate, onDelete }) {
  return (
    <ul>
        {tasks.map((task) => (
            <TaskItem key={task.id} task={task} onUpdate={onUpdate} onDelete={onDelete} />
        ))}
    </ul>
  );
}