export const API = 'https://6a145c2e6c7db8aac0546366.mockapi.io/tasks';

export const fetchTasks = async () => {
    const response = await fetch(API);
    if (!response.ok) {
        throw new Error('Failed fetch');
    }
    return response.json();
}

export const promiseTasks = fetchTasks();