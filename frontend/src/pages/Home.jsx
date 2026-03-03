import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-gray-800 mb-4">
          Welcome to ExpertGuard
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Expert-verified products you can trust
        </p>
        <Link
          to="/marketplace"
          className="bg-blue-600 text-white px-8 py-3 rounded-lg text-lg hover:bg-blue-700"
        >
          Browse Marketplace
        </Link>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mt-16">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-2xl font-bold mb-3">For Sellers</h3>
          <p className="text-gray-600 mb-4">
            Submit your products for expert verification and reach trusted buyers
          </p>
          <Link to="/register" className="text-blue-600 hover:underline">
            Get Started →
          </Link>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-2xl font-bold mb-3">For Buyers</h3>
          <p className="text-gray-600 mb-4">
            Browse verified products and bid with confidence
          </p>
          <Link to="/marketplace" className="text-blue-600 hover:underline">
            Browse Now →
          </Link>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-2xl font-bold mb-3">For Technicians</h3>
          <p className="text-gray-600 mb-4">
            Review and verify products with your expertise
          </p>
          <Link to="/register" className="text-blue-600 hover:underline">
            Join Us →
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
