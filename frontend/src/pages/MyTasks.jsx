import { useEffect, useState } from 'react';
import { getMyTasks, updateTaskStatus } from '../services/api';

const GUEST_TASKS_KEY = 'hopeworks_guest_tasks';

const readGuestTasks = () => {
  try {
    return JSON.parse(localStorage.getItem(GUEST_TASKS_KEY) || '[]');
  } catch {
    return [];
  }
};

const writeGuestTasks = (tasks) => {
  localStorage.setItem(GUEST_TASKS_KEY, JSON.stringify(tasks));
};

const MyTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modeMessage, setModeMessage] = useState('');

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    const hasToken = !!localStorage.getItem('token');

    if (!hasToken) {
      setTasks(readGuestTasks());
      setModeMessage('Guest mode: showing locally saved tasks.');
      setLoading(false);
      return;
    }

    try {
      const { data } = await getMyTasks();
      setTasks(Array.isArray(data) ? data : []);
      setModeMessage('');
    } catch (err) {
      console.error(err);
      setTasks(readGuestTasks());
      setModeMessage('Backend unavailable: showing locally saved tasks.');
    } finally {
      setLoading(false);
    }
  };

  const updateGuestStatus = (taskId, newStatus) => {
    const next = tasks.map((task) => (task._id === taskId ? { ...task, status: newStatus } : task));
    setTasks(next);
    writeGuestTasks(next);
  };

  const handleStatusChange = async (taskId, newStatus) => {
    const hasToken = !!localStorage.getItem('token');

    if (!hasToken) {
      updateGuestStatus(taskId, newStatus);
      return;
    }

    try {
      await updateTaskStatus(taskId, newStatus);
      fetchTasks();
    } catch (err) {
      updateGuestStatus(taskId, newStatus);
      setModeMessage('Saved status locally because backend update failed.');
    }
  };

  if (loading) return <div className="text-center mt-10">Loading your tasks...</div>;

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">My Tasks</h1>

      {modeMessage && (
        <div className="mb-4 rounded-lg border border-blue-200 bg-blue-50 p-3 text-sm text-blue-800">{modeMessage}</div>
      )}

      {tasks.length === 0 ? (
        <p className="text-gray-600">You have no assigned tasks yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tasks.map((task) => (
            <div key={task._id} className="bg-white p-6 rounded shadow border">
              <h3 className="text-xl font-semibold mb-2">{task.need?.title || 'Task'}</h3>
              <p className="text-gray-600 mb-4">
                Status: <span className="font-bold text-blue-600">{task.status}</span>
              </p>

              <select
                className="w-full border p-2 rounded mb-2"
                value={task.status}
                onChange={(e) => handleStatusChange(task._id, e.target.value)}
              >
                <option value="pending">Pending</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyTasks;
