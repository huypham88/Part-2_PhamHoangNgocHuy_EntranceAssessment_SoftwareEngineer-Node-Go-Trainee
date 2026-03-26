import * as taskService from "../services/task.service.js";

export const createTask = (req, res, next) => {
    try {
        const { title } = req.body;

        if (!title || typeof title !== "string") {
            return res.status(400).json({
                message: "Title must be a non-empty string",
            });
        }

        const task = taskService.createTask(title);
        res.status(201).json(task);
    } catch (err) {
        next(err);
    }
};

export const getTasks = (req, res, next) => {
    try {
        const tasks = taskService.getAllTasks(req.query);
        res.json(tasks);
    } catch (err) {
        next(err);
    }
};

export const getTask = (req, res, next) => {
    try {
        const id = parseInt(req.params.id);
        const task = taskService.getTaskById(id);

        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }

        res.json(task);
    } catch (err) {
        next(err);
    }
};

export const updateTask = (req, res, next) => {
    try {
        const id = parseInt(req.params.id);
        const task = taskService.updateTask(id, req.body);

        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }

        res.json(task);
    } catch (err) {
        next(err);
    }
};

export const deleteTask = (req, res, next) => {
    try {
        const id = parseInt(req.params.id);
        const task = taskService.deleteTask(id);

        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }

        res.json(task);
    } catch (err) {
        next(err);
    }
};
