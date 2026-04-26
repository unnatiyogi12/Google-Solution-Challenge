import { Link } from 'react-router-dom';

const Landing = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center pt-20">
      <div className="max-w-3xl text-center px-4">
        <h1 className="text-5xl font-bold text-gray-800 mb-6">Empowering Communities Together</h1>
        <p className="text-lg text-gray-600 mb-8">
          Welcome to HopeWorks NGO. Our mission is to bridge the gap between people in need and those who have the skills to help. Whether it's teaching, building, or feeding, your time can change a life.
        </p>
        <Link to="/register" className="bg-blue-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition">
          Join Us Today
        </Link>
      </div>
    </div>
  );
};

export default Landing;