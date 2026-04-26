import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useContext, useMemo, useState } from 'react';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = useMemo(() => {
    const baseLinks = [
      { to: '/dashboard', label: 'Dashboard' },
      { to: '/my-tasks', label: 'My Tasks' }
    ];

    if (!user) {
      return [
        ...baseLinks,
        { to: '/login', label: 'Login' }
      ];
    }

    return baseLinks;
  }, [user]);

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate('/');
  };

  const handleNavigate = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-40 border-b border-blue-100 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="text-xl font-bold tracking-wide text-blue-700" onClick={handleNavigate}>
          HopeWorks NGO
        </Link>

        <button
          onClick={() => setMenuOpen((v) => !v)}
          className="rounded-md border border-blue-200 px-3 py-1 text-sm font-medium text-blue-700 md:hidden"
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>

        <div className="hidden items-center gap-2 md:flex">
          {links.map((link) => {
            const isActive = location.pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                  isActive ? 'bg-blue-600 text-white' : 'text-blue-700 hover:bg-blue-50'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          {user ? (
            <button
              onClick={handleLogout}
              className="rounded-lg bg-red-500 px-3 py-2 text-sm font-medium text-white hover:bg-red-600"
            >
              Logout
            </button>
          ) : (
            <Link
              to="/register"
              className="rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
              Join Us
            </Link>
          )}
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-blue-100 bg-white px-4 py-3 md:hidden">
          <div className="flex flex-col gap-2">
            {links.map((link) => {
              const isActive = location.pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={handleNavigate}
                  className={`rounded-lg px-3 py-2 text-sm font-medium ${
                    isActive ? 'bg-blue-600 text-white' : 'text-blue-700 hover:bg-blue-50'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            {user ? (
              <button
                onClick={handleLogout}
                className="rounded-lg bg-red-500 px-3 py-2 text-left text-sm font-medium text-white hover:bg-red-600"
              >
                Logout
              </button>
            ) : (
              <Link
                to="/register"
                onClick={handleNavigate}
                className="rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-700"
              >
                Join Us
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
