import { useEffect, useMemo, useState } from 'react';
import { getNeeds, assignTask } from '../services/api';

const TABS = ['all', 'high', 'medium', 'low'];
const GUEST_TASKS_KEY = 'hopeworks_guest_tasks';

const DEMO_NEEDS = [
  {
    _id: 'demo-1',
    title: 'Community Nutrition Drive',
    category: 'health',
    urgency: 'high',
    description: 'Help distribute nutrition kits to families with children in need.',
    location: 'Sadar Bazar',
    state: 'Delhi',
    requiredSkill: 'coordination'
  },
  {
    _id: 'demo-2',
    title: 'Girls Education Mentoring',
    category: 'education',
    urgency: 'medium',
    description: 'Volunteer as a weekend mentor for grade 8-10 students.',
    location: 'Lucknow Central',
    state: 'Uttar Pradesh',
    requiredSkill: 'teaching'
  },
  {
    _id: 'demo-3',
    title: 'Clean Water Awareness Camp',
    category: 'community',
    urgency: 'low',
    description: 'Assist local teams in running awareness sessions and registration desks.',
    location: 'Indore East',
    state: 'Madhya Pradesh',
    requiredSkill: 'communication'
  }
];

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

const Dashboard = () => {
  const [needs, setNeeds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showControls, setShowControls] = useState(true);

  useEffect(() => {
    const fetchNeeds = async () => {
      try {
        const { data } = await getNeeds();
        setNeeds(Array.isArray(data) && data.length > 0 ? data : DEMO_NEEDS);
      } catch (err) {
        console.error('Error fetching needs, using demo data:', err);
        setNeeds(DEMO_NEEDS);
      } finally {
        setLoading(false);
      }
    };

    fetchNeeds();
  }, []);

  const filteredNeeds = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();

    return needs
      .filter((need) => (activeTab === 'all' ? true : String(need.urgency || '').toLowerCase() === activeTab))
      .filter((need) => {
        if (!q) return true;
        const haystack = [need.title, need.category, need.state, need.location, need.description]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        return haystack.includes(q);
      });
  }, [activeTab, needs, searchTerm]);

  const saveGuestTask = (need) => {
    const current = readGuestTasks();
    const alreadyExists = current.some((task) => task.need?._id === need._id);
    if (alreadyExists) {
      return false;
    }

    const next = [
      ...current,
      {
        _id: `guest-${need._id}`,
        status: 'pending',
        need: {
          _id: need._id,
          title: need.title || need.category || 'NGO Need'
        }
      }
    ];

    writeGuestTasks(next);
    return true;
  };

  const handleVolunteer = async (need) => {
    const hasToken = !!localStorage.getItem('token');

    if (!hasToken) {
      const created = saveGuestTask(need);
      setMessage(created ? 'Saved to My Tasks (guest mode).' : 'Already saved in your guest tasks.');
      setTimeout(() => setMessage(''), 3000);
      return;
    }

    try {
      await assignTask(need._id);
      setMessage('Successfully volunteered for this task!');
    } catch (err) {
      const created = saveGuestTask(need);
      setMessage(created ? 'Backend not available. Saved locally to My Tasks.' : 'Task already exists locally.');
    }

    setTimeout(() => setMessage(''), 3000);
  };

  if (loading) return <div className="text-center mt-10">Loading needs...</div>;

  return (
    <div className="mx-auto max-w-6xl p-4 md:p-6">
      <div className="mb-6 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 p-6 text-white shadow-lg">
        <h1 className="text-3xl font-bold">Open NGO Needs</h1>
        <p className="mt-2 text-blue-50">Discover tasks and volunteer where your help matters most.</p>
      </div>

      {!localStorage.getItem('token') && (
        <div className="mb-4 rounded-lg border border-blue-200 bg-blue-50 p-3 text-sm text-blue-800">
          Guest mode is ON. You can browse and save tasks without signing in.
        </div>
      )}

      {message && <div className="mb-4 rounded-lg bg-green-100 p-3 text-green-800">{message}</div>}

      <div className="mb-6 overflow-hidden rounded-xl border border-blue-100 bg-white shadow-sm">
        <button
          onClick={() => setShowControls((v) => !v)}
          className="flex w-full items-center justify-between px-4 py-3 text-left font-semibold text-blue-700"
        >
          <span>Filters & Tabs</span>
          <span>{showControls ? 'Hide' : 'Show'}</span>
        </button>

        {showControls && (
          <div className="space-y-4 border-t border-blue-100 p-4">
            <div className="flex flex-wrap gap-2">
              {TABS.map((tab) => {
                const isActive = activeTab === tab;
                return (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`rounded-lg px-4 py-2 text-sm font-semibold capitalize transition ${
                      isActive ? 'bg-blue-600 text-white' : 'bg-blue-50 text-blue-700 hover:bg-blue-100'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            <input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by location, state, category, or description"
              className="w-full rounded-lg border border-blue-100 px-3 py-2 outline-none ring-blue-300 focus:ring"
            />
          </div>
        )}
      </div>

      <p className="mb-4 text-sm text-gray-600">Showing {filteredNeeds.length} needs</p>

      {filteredNeeds.length === 0 ? (
        <div className="rounded-xl border border-dashed border-blue-200 bg-blue-50 p-8 text-center text-blue-700">
          No needs found for this filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredNeeds.slice(0, 120).map((need) => (
            <div key={need._id} className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
              <div className="mb-2 inline-block rounded-full bg-blue-50 px-2 py-1 text-xs font-semibold uppercase tracking-wide text-blue-700">
                {need.urgency || 'normal'} urgency
              </div>
              <h3 className="mb-2 text-lg font-bold text-gray-800">{need.title || need.category || 'NGO Need'}</h3>
              <p className="mb-3 text-sm text-gray-600">{need.description || 'No description available.'}</p>
              <div className="mb-4 space-y-1 text-sm text-gray-500">
                <p>Location: {need.location || 'N/A'}</p>
                <p>State: {need.state || 'N/A'}</p>
                <p>Skill: {need.requiredSkill || need.category || 'general'}</p>
              </div>
              <button
                onClick={() => handleVolunteer(need)}
                className="w-full rounded-lg bg-blue-600 py-2 font-medium text-white hover:bg-blue-700"
              >
                Volunteer
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
