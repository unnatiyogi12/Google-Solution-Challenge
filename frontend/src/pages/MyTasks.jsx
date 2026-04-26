import { useEffect, useState } from 'react';
import { getMyTasks, updateTaskStatus } from '../services/api';

const MyTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const { data } = await getMyTasks();
      setTasks(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      await updateTaskStatus(taskId, newStatus);
      fetchTasks(); // Refresh list to reflect changes
    } catch (err) {
      alert("Failed to update status");
    }
  };

  if (loading) return <div className="text-center mt-10">Loading your tasks...</div>;

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">My Tasks</h1>
      
      {tasks.length === 0 ? (
        <p className="text-gray-600">You have no assigned tasks yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tasks.map(task => (
            <div key={task._id} className="bg-white p-6 rounded shadow border">
              <h3 className="text-xl font-semibold mb-2">{task.need.title}</h3>
              <p className="text-gray-600 mb-4">Status: <span className="font-bold text-blue-600">{task.status}</span></p>
              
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
