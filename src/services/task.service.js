let tasks = [];
let currentId = 1;

export const createTask = (title) => {
    const newTask = {
        id: currentId++,
        title,
        completed: false,
        createdAt: new Date(),
    };

    tasks.push(newTask);
    return newTask;
};

export const getAllTasks = (query) => {
    let result = [...tasks];

    // filter
    if (query.completed !== undefined) {
        result = result.filter(
            (t) => t.completed === (query.completed === "true"),
        );
    }

    // search
    if (query.keyword) {
        result = result.filter((t) =>
            t.title.toLowerCase().includes(query.keyword.toLowerCase()),
        );
    }

    return result;
};

export const getTaskById = (id) => {
    return tasks.find((t) => t.id === id);
};

export const updateTask = (id, data) => {
    const task = tasks.find((t) => t.id === id);
    if (!task) return null;

    if (data.title !== undefined) task.title = data.title;
    if (data.completed !== undefined) task.completed = data.completed;

    return task;
};

export const deleteTask = (id) => {
    const index = tasks.findIndex((t) => t.id === id);
    if (index === -1) return null;

    return tasks.splice(index, 1)[0];
};
