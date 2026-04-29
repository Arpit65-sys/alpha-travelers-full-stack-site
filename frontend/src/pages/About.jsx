import React from 'react';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <div className="relative h-[60vh]">
        <img 
          src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
          alt="About Us Hero" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gray-900/60"></div>
        <div className="absolute inset-0 flex items-center justify-center text-center px-4">
          <div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight">Our Story</h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto">
              We believe travel is the only thing you buy that makes you richer. Alpha Travelers was born from a passion to connect people with the world's most extraordinary places.
            </p>
          </div>
        </div>
      </div>

      {/* Mission Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              At Alpha Travelers, our mission is to curate exceptional travel experiences that inspire, transform, and create lifelong memories. We go beyond the typical tourist routes to bring you authentic, immersive journeys.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Founded in 2026, we have quickly become the premier choice for discerning travelers who demand quality, reliability, and unparalleled service in every aspect of their journey.
            </p>
            
            <div className="mt-10 grid grid-cols-2 gap-8">
              <div>
                <h4 className="text-4xl font-black text-blue-600 mb-2">5k+</h4>
                <p className="text-gray-500 font-medium">Happy Travelers</p>
              </div>
              <div>
                <h4 className="text-4xl font-black text-blue-600 mb-2">150+</h4>
                <p className="text-gray-500 font-medium">Global Destinations</p>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <img src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Travel" className="rounded-2xl h-64 w-full object-cover shadow-lg" />
            <img src="https://images.unsplash.com/photo-1527631746610-bca00a040d60?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Travel" className="rounded-2xl h-64 w-full object-cover shadow-lg" />
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Meet Our Experts</h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              The passionate people behind your perfect itineraries.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { name: 'Sarah Jenkins', role: 'Founder & CEO', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
              { name: 'Michael Chen', role: 'Head of Operations', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
              { name: 'Elena Rodriguez', role: 'Lead Travel Curator', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' }
            ].map((member, i) => (
              <div key={i} className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-shadow">
                <img src={member.img} alt={member.name} className="w-full h-80 object-cover" />
                <div className="p-6 text-center">
                  <h3 className="text-xl font-bold text-gray-900">{member.name}</h3>
                  <p className="text-blue-600 font-medium">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-[#1e293b] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Ready to start your journey?</h2>
          <Link to="/plans" className="inline-block px-8 py-4 bg-white text-blue-600 font-bold rounded-full shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1">
            Explore Destinations
          </Link>
        </div>
      </div>
    </div>
  );
};

export default About;
