import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';

const PlanDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [travelersCount, setTravelersCount] = useState(1);
  const [bookingDate, setBookingDate] = useState('');
  const [bookingLoading, setBookingLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchPlan = async () => {
      try {
        const { data } = await api.get(`/plans/${id}`);
        setPlan(data);
      } catch (error) {
        console.error('Error fetching plan', error);
      } finally {
        setLoading(false);
      }
    };
    fetchPlan();
  }, [id]);

  const handleBook = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }
    
    setBookingLoading(true);
    setMessage('');

    try {
      await api.post('/bookings', {
        planId: plan._id,
        travelersCount,
        bookingDate
      });
      setMessage('Booking successful! Redirecting to dashboard...');
      setTimeout(() => navigate('/dashboard'), 2000);
    } catch (error) {
      setMessage('Booking failed. Please try again.');
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-600"></div>
    </div>
  );

  if (!plan) return <div className="text-center py-20 text-2xl font-bold text-gray-700">Plan not found</div>;

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Hero Header */}
      <div className="relative h-[50vh] w-full">
        <img src={plan.image} alt={plan.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full p-8 max-w-7xl mx-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-md">{plan.title}</h1>
            <div className="flex items-center text-gray-200 space-x-6 text-lg">
              <span className="flex items-center">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                {plan.destination}
              </span>
              <span className="flex items-center">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                {plan.durationDays} Days
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-10">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Overview</h2>
              <p className="text-lg text-gray-600 leading-relaxed whitespace-pre-line">
                {plan.description}
              </p>
            </div>
            
            {plan.highlights && plan.highlights.length > 0 && (
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Highlights</h2>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {plan.highlights.map((highlight, index) => (
                    <li key={index} className="flex items-start bg-blue-50/50 p-4 rounded-xl border border-blue-100">
                      <svg className="w-6 h-6 text-blue-500 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                      <span className="text-gray-700">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Booking Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-gray-100 sticky top-28">
              <div className="flex justify-between items-end mb-8 border-b border-gray-100 pb-6">
                <div>
                  <p className="text-gray-500 text-sm font-medium mb-1">Price per person</p>
                  <p className="text-4xl font-black text-gray-900">₹{plan.price}</p>
                </div>
              </div>

              {message && (
                <div className={`p-4 rounded-xl mb-6 text-sm font-medium ${message.includes('successful') ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                  {message}
                </div>
              )}

              <form onSubmit={handleBook} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Select Date</label>
                  <input 
                    type="date" 
                    required 
                    min={new Date().toISOString().split('T')[0]}
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-gray-700"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Number of Travelers</label>
                  <div className="flex items-center bg-gray-50 rounded-xl border border-gray-200 overflow-hidden">
                    <button type="button" onClick={() => setTravelersCount(Math.max(1, travelersCount - 1))} className="px-5 py-3 text-gray-600 hover:bg-gray-200 transition-colors font-medium">-</button>
                    <input 
                      type="number" 
                      min="1" 
                      required
                      value={travelersCount}
                      onChange={(e) => setTravelersCount(parseInt(e.target.value) || 1)}
                      className="w-full text-center bg-transparent focus:outline-none font-semibold text-gray-900"
                    />
                    <button type="button" onClick={() => setTravelersCount(travelersCount + 1)} className="px-5 py-3 text-gray-600 hover:bg-gray-200 transition-colors font-medium">+</button>
                  </div>
                </div>

                <div className="flex justify-between items-center py-4 border-t border-b border-gray-100 mt-6">
                  <span className="text-gray-600 font-medium">Total</span>
                  <span className="text-2xl font-bold text-blue-600">₹{plan.price * travelersCount}</span>
                </div>

                <button 
                  type="submit" 
                  disabled={bookingLoading}
                  className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-lg font-bold rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5 disabled:opacity-70 flex justify-center items-center"
                >
                  {bookingLoading ? (
                    <svg className="animate-spin h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                  ) : user ? 'Book Now' : 'Login to Book'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlanDetails;
