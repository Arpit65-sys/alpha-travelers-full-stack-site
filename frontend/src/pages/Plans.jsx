import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const Plans = () => {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const { data } = await api.get('/plans');
        setPlans(data);
      } catch (error) {
        console.error('Error fetching plans', error);
      } finally {
        setLoading(false);
      }
    };
    fetchPlans();
  }, []);

  const filteredPlans = plans.filter(plan => 
    plan.destination.toLowerCase().includes(searchTerm.toLowerCase()) ||
    plan.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 pt-10 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
            Discover Our Travel <span className="text-blue-600">Plans</span>
          </h1>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
            Choose from our curated list of premium travel experiences around the globe.
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-md mx-auto mb-16">
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <svg className="h-5 w-5 text-gray-400 group-focus-within:text-blue-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
              </svg>
            </div>
            <input 
              type="text" 
              placeholder="Search by location or plan name..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-11 pr-4 py-3 border-2 border-gray-200 rounded-2xl leading-5 bg-white placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all text-gray-900 shadow-sm"
            />
          </div>
          {searchTerm && (
            <p className="text-center mt-3 text-sm text-gray-500 animate-fade-in">
              Found {filteredPlans.length} results for "{searchTerm}"
            </p>
          )}
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="bg-white rounded-2xl h-96 animate-pulse shadow-md">
                <div className="h-60 bg-gray-200 rounded-t-2xl"></div>
                <div className="p-6 space-y-4">
                  <div className="h-6 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-4 bg-gray-200 rounded w-full"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <>
            {filteredPlans.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                {filteredPlans.map(plan => (
                  <div key={plan._id} className="bg-white rounded-3xl flex flex-col overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group">
                    <div className="relative h-64 overflow-hidden">
                      <img 
                        src={plan.image} 
                        alt={plan.title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-4 py-1.5 rounded-2xl text-sm font-black text-blue-600 shadow-lg border border-blue-50">
                        ₹{plan.price.toLocaleString('en-IN')}
                      </div>
                      <div className="absolute bottom-4 left-4 bg-black/40 backdrop-blur-md px-3 py-1 rounded-xl text-xs font-bold text-white border border-white/20">
                        {plan.durationDays} Days
                      </div>
                    </div>
                    <div className="p-7 flex flex-col flex-grow">
                      <div className="flex items-center text-xs font-bold text-blue-600 uppercase tracking-widest mb-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mr-2"></span>
                        {plan.destination}
                      </div>
                      <h3 className="text-2xl font-extrabold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">{plan.title}</h3>
                      <p className="text-gray-500 text-sm mb-6 line-clamp-4 leading-relaxed flex-grow whitespace-pre-line">
                        {plan.description}
                      </p>
                      
                      <Link 
                        to={`/plans/${plan._id}`} 
                        className="w-full flex items-center justify-center px-6 py-3.5 border-2 border-blue-600 text-sm font-bold rounded-2xl text-blue-600 bg-white hover:bg-blue-600 hover:text-white transition-all shadow-sm"
                      >
                        View Itinerary
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-white rounded-3xl shadow-sm border-2 border-dashed border-gray-200">
                <div className="bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-10 h-10 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 9.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">No plans found</h3>
                <p className="text-gray-500">We couldn't find any plans matching your search. Try a different location!</p>
                <button 
                  onClick={() => setSearchTerm('')}
                  className="mt-6 text-blue-600 font-bold hover:underline"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Plans;
