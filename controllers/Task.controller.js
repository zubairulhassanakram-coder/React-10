
import Task from "../models/Task.model.js";


const createTask = async (req, res) => {
    const { title, description } = req.body;
    const userId = req.user.userId;
    if (!title || !description) {
        return res.status(400).json({ message: "Title and description are required" })
    }

    if (!userId) {
        return res.status(400).json({ message: "User Id is required" })
    }

    try {

        const newTask = await Task.create({ title, description, user: userId })

        if (!newTask) {
            return res.status(400).json(
                { message: "Failed to create task" }
            )
        }

        return res.status(201).json(
            {
                message: "Task created successfully",
                task: newTask
            }
        )

    } catch (error) {
        console.error("Error creating task:", error);
        return res.status(500).json({ message: "Error creating task" })
    }


}



const getMyTasks = async (req, res) => {
    const userId = req.user.userId;
    if (!userId) {
        return res.status(400).json({ message: "User Id is required" })
    }

    try {
        const tasks = await Task.find({ user: userId })
        if (tasks.length === 0) {
            return res.status(200).json({ message: "You have not created any tasks yet" })
        }
        return res.status(200).json(
            {
                message: "Tasks fetched successfully",
                tasks
            }
        )
    } catch (error) {
        console.error("Error fetching tasks:", error);
        return res.status(500).json({ message: "Error fetching tasks" })
    }
}

const updateTask = async (req, res) => {

    const taskId = req.params.taskId;
    const { title, description, isCompleted } = req.body;
    const userId = req.user.userId;

    try {
        const task = await Task.findById(taskId)
        if (!task) {
            return res.status(404).json({ message: "Task not found" })
        }
        if (task.user.toString() !== userId) {
            return res.status(403).json({ message: "You are not authorized to update this task" })
        }
        if (title) {
            task.title = title
        }
        if (description) {
            task.description = description
        }
        if (isCompleted !== undefined) {
            task.isCompleted = isCompleted
        }
        await task.save()
        return res.status(200).json(
            {
                message: "Task updated successfully",
                task
            }
        )
    } catch (error) {
        console.error("Error updating task:", error);
        return res.status(500).json({ message: "Error updating task" })
    }


}

const deleteTask = async (req, res) => {

    const taskId = req.params.taskId;
    const userId = req.user.userId;

    try {
        const task = await Task.findById(taskId)
        if (!task) {
            return res.status(404).json({ message: "Task not found" })
        }
        if (task.user.toString() !== userId) {
            return res.status(403).json({ message: "You are not authorized to delete this task" })
        }
        await task.deleteOne()
        return res.status(200).json(
            {
                message: "Task deleted successfully",
            }
        )
    } catch (error) {
        console.error("Error deleting task:", error);
        return res.status(500).json({ message: "Error deleting task" })
    }
}

export { createTask, getMyTasks, updateTask, deleteTask }
