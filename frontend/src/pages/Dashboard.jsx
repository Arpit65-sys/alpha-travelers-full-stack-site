import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const Dashboard = () => {
  const { user, loading: authLoading } = useContext(AuthContext);
  const navigate = useNavigate();
  
  const [activeTab, setActiveTab] = useState('bookings');
  
  // Data states
  const [bookings, setBookings] = useState([]);
  const [users, setUsers] = useState([]);
  const [plans, setPlans] = useState([]);
  const [locations, setLocations] = useState([]);
  const [dataLoading, setDataLoading] = useState(true);

  // Form states
  const [showPlanForm, setShowPlanForm] = useState(false);
  const [editPlanId, setEditPlanId] = useState(null);
  const [planForm, setPlanForm] = useState({ title: '', description: '', destination: '', price: '', durationDays: '', image: '', highlights: '' });

  const [showLocationForm, setShowLocationForm] = useState(false);
  const [editLocationId, setEditLocationId] = useState(null);
  const [locationForm, setLocationForm] = useState({ name: '', image: '', description: '' });

  const [showBookingForm, setShowBookingForm] = useState(false);
  const [bookingForm, setBookingForm] = useState({ planId: '', travelersCount: 1, bookingDate: '' });

  const [showUserForm, setShowUserForm] = useState(false);
  const [userForm, setUserForm] = useState({ name: '', email: '', password: '', role: 'user' });

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/login');
      return;
    }

    if (user) {
      fetchData();
    }
  }, [user, authLoading, navigate]);

  const fetchData = async () => {
    setDataLoading(true);
    try {
      const bookingUrl = user.role === 'admin' ? '/bookings' : '/bookings/mybookings';
      const { data: bookingsData } = await api.get(bookingUrl);
      setBookings(bookingsData);

      if (user.role === 'admin') {
        const { data: usersData } = await api.get('/users');
        setUsers(usersData);
        
        const { data: plansData } = await api.get('/plans');
        setPlans(plansData);

        const { data: locationsData } = await api.get('/locations');
        setLocations(locationsData);
      }
    } catch (error) {
      console.error('Error fetching dashboard data', error);
    } finally {
      setDataLoading(false);
    }
  };

  const handleToggleUser = async (userId) => {
    try {
      await api.put(`/users/${userId}/status`);
      setUsers(users.map(u => u._id === userId ? { ...u, isDisabled: !u.isDisabled } : u));
    } catch (error) {
      alert(error.response?.data?.message || 'Error updating user');
    }
  };

  const handleCreateUser = async (e) => {
    e.preventDefault();
    try {
      await api.post('/users', userForm);
      setShowUserForm(false);
      setUserForm({ name: '', email: '', password: '', role: 'user' });
      fetchData();
    } catch (error) {
      alert(error.response?.data?.message || 'Error creating user');
    }
  };

  const openCreatePlanForm = () => {
    setEditPlanId(null);
    setPlanForm({ title: '', description: '', destination: '', price: '', durationDays: '', image: '', highlights: '' });
    setShowPlanForm(true);
  };

  const openEditPlanForm = (plan) => {
    setEditPlanId(plan._id);
    setPlanForm({ 
      title: plan.title, 
      description: plan.description, 
      destination: plan.destination, 
      price: plan.price, 
      durationDays: plan.durationDays, 
      image: plan.image, 
      highlights: plan.highlights.join(', ')
    });
    setShowPlanForm(true);
  };

  const handleCreateOrUpdatePlan = async (e) => {
    e.preventDefault();
    try {
      const planData = {
        ...planForm,
        highlights: planForm.highlights.split(',').map(h => h.trim())
      };

      if (editPlanId) {
        await api.put(`/plans/${editPlanId}`, planData);
      } else {
        await api.post('/plans', planData);
      }
      
      setShowPlanForm(false);
      setEditPlanId(null);
      setPlanForm({ title: '', description: '', destination: '', price: '', durationDays: '', image: '', highlights: '' });
      fetchData();
    } catch (error) {
      alert('Error saving plan');
    }
  };

  const openCreateLocationForm = () => {
    setEditLocationId(null);
    setLocationForm({ name: '', image: '', description: '' });
    setShowLocationForm(true);
  };

  const openEditLocationForm = (loc) => {
    setEditLocationId(loc._id);
    setLocationForm({ name: loc.name, image: loc.image, description: loc.description });
    setShowLocationForm(true);
  };

  const handleCreateOrUpdateLocation = async (e) => {
    e.preventDefault();
    try {
      if (editLocationId) {
        await api.put(`/locations/${editLocationId}`, locationForm);
      } else {
        await api.post('/locations', locationForm);
      }
      
      setShowLocationForm(false);
      setEditLocationId(null);
      setLocationForm({ name: '', image: '', description: '' });
      fetchData();
    } catch (error) {
      alert('Error saving location');
    }
  };

  const handleDeletePlan = async (planId) => {
    if (window.confirm('Are you sure you want to delete this travel plan?')) {
      try {
        await api.delete(`/plans/${planId}`);
        fetchData();
      } catch (error) {
        alert('Error deleting plan');
      }
    }
  };

  const handleDeleteLocation = async (locId) => {
    if (window.confirm('Are you sure you want to delete this location? All plans associated with it might be affected.')) {
      try {
        await api.delete(`/locations/${locId}`);
        fetchData();
      } catch (error) {
        alert('Error deleting location');
      }
    }
  };

  const handleExportUsers = () => {
    const headers = ['Name', 'Email', 'Role', 'Status'];
    const csvData = users.map(u => [
      u.name,
      u.email,
      u.role,
      u.isDisabled ? 'Disabled' : 'Active'
    ]);
    
    const csvContent = [
      headers.join(','),
      ...csvData.map(row => row.join(','))
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `alpha_travelers_users_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCreateBooking = async (e) => {
    e.preventDefault();
    try {
      await api.post('/bookings', bookingForm);
      setShowBookingForm(false);
      setBookingForm({ planId: '', travelersCount: 1, bookingDate: '' });
      fetchData();
    } catch (error) {
      alert('Error creating booking');
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-[80vh] bg-gray-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Dashboard Header */}
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 mb-10 flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center space-x-6">
            <div className="h-20 w-20 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-500 flex items-center justify-center text-white text-3xl font-bold shadow-lg">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Welcome, {user.name}</h1>
              <p className="text-gray-500 font-medium capitalize mt-1 flex items-center">
                <span className={`inline-block w-2 h-2 rounded-full mr-2 ${user.role === 'admin' ? 'bg-red-500' : 'bg-green-500'}`}></span>
                {user.role} Account
              </p>
            </div>
          </div>
        </div>

        {/* Tabs for Admin */}
        {user.role === 'admin' && (
          <div className="flex space-x-4 mb-8 border-b border-gray-200 overflow-x-auto">
            <button 
              onClick={() => setActiveTab('bookings')} 
              className={`py-3 px-6 font-semibold text-lg border-b-2 transition-colors whitespace-nowrap ${activeTab === 'bookings' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
            >
              Manage Bookings
            </button>
            <button 
              onClick={() => setActiveTab('plans')} 
              className={`py-3 px-6 font-semibold text-lg border-b-2 transition-colors whitespace-nowrap ${activeTab === 'plans' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
            >
              Manage Plans
            </button>
            <button 
              onClick={() => setActiveTab('locations')} 
              className={`py-3 px-6 font-semibold text-lg border-b-2 transition-colors whitespace-nowrap ${activeTab === 'locations' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
            >
              Manage Locations
            </button>
            <button 
              onClick={() => setActiveTab('users')} 
              className={`py-3 px-6 font-semibold text-lg border-b-2 transition-colors whitespace-nowrap ${activeTab === 'users' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
            >
              Manage Users
            </button>
          </div>
        )}

        {/* Main Content Area */}
        {dataLoading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <div>
            
            {/* BOOKINGS TAB */}
            {activeTab === 'bookings' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">
                    {user.role === 'admin' ? 'All Bookings' : 'My Bookings'}
                  </h2>
                  {user.role === 'admin' && (
                    <button onClick={() => setShowBookingForm(!showBookingForm)} className="px-5 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors">
                      {showBookingForm ? 'Cancel' : '+ Create Booking'}
                    </button>
                  )}
                </div>

                {showBookingForm && (
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 mb-8">
                    <h3 className="text-xl font-bold mb-4">Create New Booking</h3>
                    <form onSubmit={handleCreateBooking} className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Select Plan</label>
                        <select required value={bookingForm.planId} onChange={e => setBookingForm({...bookingForm, planId: e.target.value})} className="w-full border-gray-300 rounded-lg p-2 border">
                          <option value="">Select a plan</option>
                          {plans.map(p => <option key={p._id} value={p._id}>{p.title}</option>)}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                        <input type="date" required value={bookingForm.bookingDate} onChange={e => setBookingForm({...bookingForm, bookingDate: e.target.value})} className="w-full border-gray-300 rounded-lg p-2 border" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Travelers</label>
                        <input type="number" min="1" required value={bookingForm.travelersCount} onChange={e => setBookingForm({...bookingForm, travelersCount: e.target.value})} className="w-full border-gray-300 rounded-lg p-2 border" />
                      </div>
                      <div className="md:col-span-3">
                        <button type="submit" className="px-6 py-2 bg-green-600 text-white rounded-lg font-bold">Submit Booking</button>
                      </div>
                    </form>
                  </div>
                )}

                {bookings.length === 0 ? (
                  <div className="text-center py-20 bg-white rounded-3xl border border-gray-100 border-dashed">
                    <p className="text-gray-500">No bookings found.</p>
                  </div>
                ) : (
                  <div className="bg-white shadow-sm border border-gray-100 rounded-3xl overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Plan</th>
                            {user.role === 'admin' && <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">User</th>}
                            <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Date</th>
                            <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Travelers</th>
                            <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Amount</th>
                            <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          {bookings.map((booking) => (
                            <tr key={booking._id} className="hover:bg-gray-50">
                              <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">{booking.plan?.title || 'Unknown Plan'}</td>
                              {user.role === 'admin' && <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{booking.user?.name || booking.user}</td>}
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{new Date(booking.bookingDate).toLocaleDateString()}</td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{booking.travelersCount}</td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">₹{booking.totalPrice}</td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${booking.status === 'confirmed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>{booking.status}</span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* USERS TAB */}
            {activeTab === 'users' && user.role === 'admin' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">Manage Users</h2>
                  <div className="flex space-x-3">
                    <button 
                      onClick={handleExportUsers} 
                      className="px-5 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors flex items-center"
                    >
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
                      Export CSV
                    </button>
                    <button onClick={() => setShowUserForm(!showUserForm)} className="px-5 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors">
                      {showUserForm ? 'Cancel' : '+ Create New User'}
                    </button>
                  </div>
                </div>

                {showUserForm && (
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 mb-8">
                    <h3 className="text-xl font-bold mb-4">Create New User</h3>
                    <form onSubmit={handleCreateUser} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                        <input type="text" required value={userForm.name} onChange={e => setUserForm({...userForm, name: e.target.value})} className="w-full border-gray-300 rounded-lg p-2 border" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                        <input type="email" required value={userForm.email} onChange={e => setUserForm({...userForm, email: e.target.value})} className="w-full border-gray-300 rounded-lg p-2 border" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                        <input type="password" required value={userForm.password} onChange={e => setUserForm({...userForm, password: e.target.value})} className="w-full border-gray-300 rounded-lg p-2 border" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
                        <select value={userForm.role} onChange={e => setUserForm({...userForm, role: e.target.value})} className="w-full border-gray-300 rounded-lg p-2 border">
                          <option value="user">User</option>
                          <option value="admin">Admin</option>
                        </select>
                      </div>
                      <div className="md:col-span-2">
                        <button type="submit" className="px-6 py-2 bg-green-600 text-white rounded-lg font-bold">Create User</button>
                      </div>
                    </form>
                  </div>
                )}

                <div className="bg-white shadow-sm border border-gray-100 rounded-3xl overflow-hidden">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Name</th>
                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Email</th>
                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Role</th>
                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {users.map((u) => (
                        <tr key={u._id}>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{u.name}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{u.email}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 capitalize">{u.role}</td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${!u.isDisabled ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                              {!u.isDisabled ? 'Active' : 'Disabled'}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            {u.role === 'admin' ? (
                              <span className="text-gray-400 italic">Admin (Immutable)</span>
                            ) : (
                              <button 
                                onClick={() => handleToggleUser(u._id)}
                                className={`px-4 py-2 rounded-lg font-bold text-white transition-colors ${u.isDisabled ? 'bg-green-500 hover:bg-green-600' : 'bg-red-500 hover:bg-red-600'}`}
                              >
                                {u.isDisabled ? 'Enable User' : 'Disable User'}
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* LOCATIONS TAB */}
            {activeTab === 'locations' && user.role === 'admin' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">Manage Locations</h2>
                  <button 
                    onClick={() => {
                      if (showLocationForm) {
                        setShowLocationForm(false);
                      } else {
                        openCreateLocationForm();
                      }
                    }} 
                    className="px-5 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
                  >
                    {showLocationForm ? 'Cancel' : '+ Create New Location'}
                  </button>
                </div>

                {showLocationForm && (
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 mb-8">
                    <h3 className="text-xl font-bold mb-4">{editLocationId ? 'Update Location' : 'Create New Location'}</h3>
                    <form onSubmit={handleCreateOrUpdateLocation} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Name / Region</label>
                        <input type="text" required value={locationForm.name} onChange={e => setLocationForm({...locationForm, name: e.target.value})} className="w-full border-gray-300 rounded-lg p-2 border" />
                      </div>
                      <div className="col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
                        <input type="text" required value={locationForm.image} onChange={e => setLocationForm({...locationForm, image: e.target.value})} className="w-full border-gray-300 rounded-lg p-2 border" />
                      </div>
                      <div className="col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                        <textarea required value={locationForm.description} onChange={e => setLocationForm({...locationForm, description: e.target.value})} className="w-full border-gray-300 rounded-lg p-2 border" rows="3"></textarea>
                      </div>
                      <div className="col-span-2">
                        <button type="submit" className="px-6 py-2 bg-green-600 text-white rounded-lg font-bold">
                          {editLocationId ? 'Update Location' : 'Create Location'}
                        </button>
                      </div>
                    </form>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {locations.map(loc => (
                    <div key={loc._id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex items-center p-4">
                      <img src={loc.image} className="w-16 h-16 rounded-lg object-cover mr-4" alt={loc.name} />
                      <div className="flex-1">
                        <h4 className="font-bold text-gray-900">{loc.name}</h4>
                        <p className="text-sm text-gray-500">{loc.planCount} Active Plans</p>
                      </div>
                      <div className="flex space-x-2">
                        <button 
                          onClick={() => openEditLocationForm(loc)}
                          className="p-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-lg transition-colors"
                          title="Edit Location"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                        </button>
                        <button 
                          onClick={() => handleDeleteLocation(loc._id)}
                          className="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg transition-colors"
                          title="Delete Location"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* PLANS TAB */}
            {activeTab === 'plans' && user.role === 'admin' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">Manage Travel Plans</h2>
                  <button 
                    onClick={() => {
                      if (showPlanForm) {
                        setShowPlanForm(false);
                      } else {
                        openCreatePlanForm();
                      }
                    }} 
                    className="px-5 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
                  >
                    {showPlanForm ? 'Cancel' : '+ Create New Plan'}
                  </button>
                </div>

                {showPlanForm && (
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 mb-8">
                    <h3 className="text-xl font-bold mb-4">{editPlanId ? 'Update Plan' : 'Create New Plan'}</h3>
                    <form onSubmit={handleCreateOrUpdatePlan} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="col-span-2 md:col-span-1">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                        <input type="text" required value={planForm.title} onChange={e => setPlanForm({...planForm, title: e.target.value})} className="w-full border-gray-300 rounded-lg p-2 border" />
                      </div>
                      <div className="col-span-2 md:col-span-1">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Destination (Location)</label>
                        <select 
                          required 
                          value={planForm.destination} 
                          onChange={e => {
                            const locName = e.target.value;
                            const loc = locations.find(l => l.name === locName);
                            setPlanForm({
                              ...planForm, 
                              destination: locName,
                              image: loc ? loc.image : ''
                            });
                          }} 
                          className="w-full border-gray-300 rounded-lg p-2 border"
                        >
                          <option value="">Select a location</option>
                          {locations.map(loc => (
                            <option key={loc._id} value={loc.name}>{loc.name}</option>
                          ))}
                        </select>
                      </div>
                      <div className="col-span-2 md:col-span-1">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Price (₹)</label>
                        <input type="number" required value={planForm.price} onChange={e => setPlanForm({...planForm, price: e.target.value})} className="w-full border-gray-300 rounded-lg p-2 border" />
                      </div>
                      <div className="col-span-2 md:col-span-1">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Duration (Days)</label>
                        <input type="number" required value={planForm.durationDays} onChange={e => setPlanForm({...planForm, durationDays: e.target.value})} className="w-full border-gray-300 rounded-lg p-2 border" />
                      </div>
                      {/* Hidden Image URL, handled automatically by destination selection */}
                      <div className="col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                        <textarea required value={planForm.description} onChange={e => setPlanForm({...planForm, description: e.target.value})} className="w-full border-gray-300 rounded-lg p-2 border" rows="3"></textarea>
                      </div>
                      <div className="col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Highlights (comma separated)</label>
                        <input type="text" value={planForm.highlights} onChange={e => setPlanForm({...planForm, highlights: e.target.value})} className="w-full border-gray-300 rounded-lg p-2 border" />
                      </div>
                      <div className="col-span-2">
                        <button type="submit" className="px-6 py-2 bg-green-600 text-white rounded-lg font-bold">
                          {editPlanId ? 'Update Plan' : 'Create Plan'}
                        </button>
                      </div>
                    </form>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {plans.map(p => (
                    <div key={p._id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex items-center p-4">
                      <img src={p.image} className="w-16 h-16 rounded-lg object-cover mr-4" alt={p.title} />
                      <div className="flex-1">
                        <h4 className="font-bold text-gray-900">{p.title}</h4>
                        <p className="text-sm text-gray-500">₹{p.price} • {p.durationDays} Days</p>
                      </div>
                      <div className="flex space-x-2">
                        <button 
                          onClick={() => openEditPlanForm(p)}
                          className="p-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-lg transition-colors"
                          title="Edit Plan"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                        </button>
                        <button 
                          onClick={() => handleDeletePlan(p._id)}
                          className="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg transition-colors"
                          title="Delete Plan"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
