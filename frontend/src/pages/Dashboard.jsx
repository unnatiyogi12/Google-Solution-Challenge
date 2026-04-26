import { useEffect, useState } from 'react';
import { getNeeds, assignTask } from '../services/api';

const Dashboard = () => {
  const [needs, setNeeds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchNeeds = async () => {
      try {
        const { data } = await getNeeds();
        setNeeds(data);
      } catch (err) {
        console.error('Error fetching needs:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchNeeds();
  }, []);

  const handleVolunteer = async (needId) => {
    try {
      await assignTask(needId);
      setMessage('Successfully volunteered for this task!');
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setMessage('Failed to assign task. You might already be assigned.');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  if (loading) return <div className="text-center mt-10">Loading needs...</div>;

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Open NGO Needs</h1>
      {message && <div className="bg-green-100 text-green-800 p-3 rounded mb-4">{message}</div>}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {needs.map((need) => (
          <div key={need._id} className="bg-white p-6 rounded shadow border">
            <h3 className="text-xl font-semibold mb-2">{need.title || need.category || 'NGO Need'}</h3>
            <p className="text-gray-600 mb-4">{need.description || 'No description available.'}</p>
            <div className="text-sm text-gray-500 mb-4 space-y-1">
              <p>Location: {need.location || 'N/A'}</p>
              <p>State: {need.state || 'N/A'}</p>
              <p>Required Skill: {need.requiredSkill || need.category || 'general'}</p>
              {typeof need.people_affected !== 'undefined' && (
                <p>People Affected: {need.people_affected}</p>
              )}
              {need.urgency && <p>Urgency: {need.urgency}</p>}
            </div>
            <button
              onClick={() => handleVolunteer(need._id)}
              className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
            >
              Volunteer
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
