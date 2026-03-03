import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import mockApi from '../services/mockApi';

const SellerDashboard = () => {
  const { register, handleSubmit, reset } = useForm();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await mockApi.getProducts({});
      setProducts(response.products.slice(0, 10));
    } catch (error) {
      toast.error('Failed to fetch products');
    }
  };

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await mockApi.createProduct(data);
      toast.success('Product submitted successfully!');
      reset();
      fetchProducts();
    } catch (error) {
      toast.error(error.message || 'Failed to submit product');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Seller Dashboard</h1>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold mb-4">Submit New Product</h2>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block text-gray-700 mb-2">Title</label>
              <input
                {...register('title', { required: true })}
                className="w-full px-4 py-2 border rounded-lg"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Description</label>
              <textarea
                {...register('description', { required: true })}
                className="w-full px-4 py-2 border rounded-lg"
                rows="3"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Category</label>
              <select {...register('category', { required: true })} className="w-full px-4 py-2 border rounded-lg">
                <option value="electronics">Electronics</option>
                <option value="furniture">Furniture</option>
                <option value="vehicles">Vehicles</option>
                <option value="appliances">Appliances</option>
                <option value="tools">Tools</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Original Price</label>
              <input
                type="number"
                {...register('originalPrice', { required: true })}
                className="w-full px-4 py-2 border rounded-lg"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Images</label>
              <input
                type="file"
                {...register('images')}
                multiple
                accept="image/*"
                className="w-full"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
            >
              {loading ? 'Submitting...' : 'Submit Product'}
            </button>
          </form>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold mb-4">My Products</h2>
          <div className="space-y-4">
            {products.map((product) => (
              <div key={product._id} className="border p-4 rounded-lg">
                <h3 className="font-bold">{product.title}</h3>
                <p className="text-sm text-gray-600">{product.category}</p>
                <p className="text-sm">Price: ${product.originalPrice}</p>
                <span className={`inline-block px-2 py-1 text-xs rounded ${
                  product.status === 'approved' ? 'bg-green-200 text-green-800' :
                  product.status === 'rejected' ? 'bg-red-200 text-red-800' :
                  'bg-yellow-200 text-yellow-800'
                }`}>
                  {product.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellerDashboard;
