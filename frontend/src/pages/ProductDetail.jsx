import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import mockApi from '../services/mockApi';

const ProductDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [product, setProduct] = useState(null);
  const [review, setReview] = useState(null);
  const [bids, setBids] = useState([]);
  const [messages, setMessages] = useState([]);
  const [bidAmount, setBidAmount] = useState('');
  const [messageText, setMessageText] = useState('');

  useEffect(() => {
    fetchProduct();
    fetchBids();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const response = await mockApi.getProductById(id);
      setProduct(response.product);
      setReview(response.review);
    } catch (error) {
      toast.error('Failed to fetch product');
    }
  };

  const fetchBids = async () => {
    try {
      const response = await mockApi.getBids(id);
      setBids(response);
    } catch (error) {
      console.error('Failed to fetch bids');
    }
  };

  const handlePlaceBid = async () => {
    if (!bidAmount || !user) return;
    
    try {
      const newBid = await mockApi.createBid(id, parseFloat(bidAmount));
      setBids([newBid, ...bids]);
      setBidAmount('');
      toast.success('Bid placed successfully!');
    } catch (error) {
      toast.error('Failed to place bid');
    }
  };

  const handleSendMessage = () => {
    if (!messageText || !user) return;
    
    const newMessage = {
      _id: `m${Date.now()}`,
      productId: id,
      senderId: { _id: user._id, name: user.name },
      text: messageText,
      createdAt: new Date(),
    };
    setMessages([...messages, newMessage]);
    setMessageText('');
    toast.success('Message sent!');
  };

  if (!product) return <div className="container mx-auto px-4 py-8">Loading...</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid md:grid-cols-2 gap-8">
        <div>
          {product.images && product.images[0] && (
            <img
              src={product.images[0].url}
              alt={product.title}
              className="w-full rounded-lg shadow-md"
            />
          )}
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h1 className="text-3xl font-bold mb-4">{product.title}</h1>
          <p className="text-gray-600 mb-4">{product.description}</p>
          
          <div className="mb-4">
            <span className="text-2xl font-bold text-green-600">
              ${product.suggestedPrice || product.originalPrice}
            </span>
            {product.suggestedPrice && (
              <span className="text-sm text-gray-500 ml-2 line-through">
                ${product.originalPrice}
              </span>
            )}
          </div>

          {review && (
            <div className="bg-blue-50 p-4 rounded-lg mb-4">
              <h3 className="font-bold mb-2">Technician Review</h3>
              <p className="text-sm">{review.reportText}</p>
            </div>
          )}

          {user && user.role === 'buyer' && product.status === 'approved' && (
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Place Your Bid</label>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={bidAmount}
                  onChange={(e) => setBidAmount(e.target.value)}
                  placeholder="Enter bid amount"
                  className="flex-1 px-4 py-2 border rounded-lg"
                />
                <button
                  onClick={handlePlaceBid}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
                >
                  Bid
                </button>
              </div>
            </div>
          )}

          <div className="mb-4">
            <h3 className="font-bold mb-2">Bid History</h3>
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {bids.map((bid) => (
                <div key={bid._id} className="flex justify-between text-sm border-b pb-1">
                  <span>{bid.buyerId?.name || 'Anonymous'}</span>
                  <span className="font-bold">${bid.amount}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {user && (
        <div className="mt-8 bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold mb-4">Negotiation Chat</h2>
          <div className="border rounded-lg p-4 h-64 overflow-y-auto mb-4">
            {messages.map((msg, idx) => (
              <div key={idx} className="mb-2">
                <span className="font-bold text-sm">{msg.senderId?.name}: </span>
                <span className="text-sm">{msg.text}</span>
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Type a message..."
              className="flex-1 px-4 py-2 border rounded-lg"
            />
            <button
              onClick={handleSendMessage}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetail;
