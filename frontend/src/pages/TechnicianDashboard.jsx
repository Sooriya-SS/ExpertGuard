import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import mockApi from '../services/mockApi';

const TechnicianDashboard = () => {
  const { register, handleSubmit, reset } = useForm();
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchPendingProducts();
  }, []);

  const fetchPendingProducts = async () => {
    try {
      const response = await mockApi.getProducts({ status: 'pending' });
      // For demo, show some approved products as "pending"
      const demoProducts = await mockApi.getProducts({});
      setProducts(demoProducts.products.slice(0, 5));
    } catch (error) {
      toast.error('Failed to fetch products');
    }
  };

  const onSubmit = async (data) => {
    if (!selectedProduct) return;
    
    setLoading(true);
    try {
      await mockApi.createReview(selectedProduct._id, data);
      toast.success('Review submitted successfully!');
      reset();
      setSelectedProduct(null);
      fetchPendingProducts();
    } catch (error) {
      toast.error(error.message || 'Failed to submit review');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Technician Dashboard</h1>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold mb-4">Pending Products</h2>
          <div className="space-y-4">
            {products.map((product) => (
              <div
                key={product._id}
                className={`border p-4 rounded-lg cursor-pointer hover:bg-gray-50 ${
                  selectedProduct?._id === product._id ? 'border-blue-500 bg-blue-50' : ''
                }`}
                onClick={() => setSelectedProduct(product)}
              >
                <h3 className="font-bold">{product.title}</h3>
                <p className="text-sm text-gray-600">{product.description}</p>
                <p className="text-sm">Original Price: ${product.originalPrice}</p>
              </div>
            ))}
            {products.length === 0 && (
              <p className="text-gray-500">No pending products</p>
            )}
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold mb-4">Review Product</h2>
          {selectedProduct ? (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="bg-gray-50 p-4 rounded mb-4">
                <h3 className="font-bold">{selectedProduct.title}</h3>
                <p className="text-sm">{selectedProduct.description}</p>
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Report</label>
                <textarea
                  {...register('reportText', { required: true })}
                  className="w-full px-4 py-2 border rounded-lg"
                  rows="4"
                  placeholder="Enter your technical review..."
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Suggested Price</label>
                <input
                  type="number"
                  {...register('suggestedPrice', { required: true })}
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Verified Images</label>
                <input
                  type="file"
                  {...register('verifiedImages')}
                  multiple
                  accept="image/*"
                  className="w-full"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700"
              >
                {loading ? 'Submitting...' : 'Approve & Submit Review'}
              </button>
            </form>
          ) : (
            <p className="text-gray-500">Select a product to review</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default TechnicianDashboard;
