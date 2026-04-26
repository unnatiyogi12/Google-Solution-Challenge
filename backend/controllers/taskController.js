import Task from "../models/Task.js";

// 🔥 Assign Task
export const assignTask = async (req, res) => {
  try {
    const { needId } = req.body;
    const userId = req.user;

    // ❗ prevent duplicate
    const existing = await Task.findOne({
      user: userId,
      need: needId
    });

    if (existing) {
      return res.status(400).json({
        message: "Task already assigned ❌"
      });
    }

    const task = await Task.create({
      user: userId,
      need: needId
    });

    res.json({
      message: "Task assigned ✅",
      task
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// 🔥 Get My Tasks
export const getMyTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user })
      .populate("need");

    res.json(tasks);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// 🔥 Update Status
export const updateTask = async (req, res) => {
  try {
    const { taskId, status } = req.body;

    const task = await Task.findByIdAndUpdate(
      taskId,
      { status },
      { new: true }
    );

    res.json(task);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};