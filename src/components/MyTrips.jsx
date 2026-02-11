import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const MyTrips = () => {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTrips = async () => {
      const user = JSON.parse(localStorage.getItem('user'));
      
      if (!user) {
        navigate('/login');
        return;
      }

      try {
        const response = await axios.get(`http://localhost:8081/api/trips/user/${user.email}`);
        setTrips(response.data);
      } catch (error) {
        console.error("Error fetching trips:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTrips();
  }, [navigate]);

  return (
    // 🟢 UPDATED LINE IS HERE: Added 'w-full' and 'overflow-x-hidden' to fix zoom issues
    <div className="min-h-screen bg-gradient-to-b from-[#EFF6FF] via-white to-[#DBEAFE] font-sans text-slate-900 w-full overflow-x-hidden">
      
      {/* HEADER */}
      <header className="flex justify-between items-center px-10 py-6 bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-blue-100 shadow-sm">
        <h1 className="text-2xl font-black tracking-tight text-slate-900 flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
           AI Trip Planner <span className="text-blue-600">Pro</span>
        </h1>
        <button onClick={() => navigate('/')} className="px-6 py-2 bg-white border border-blue-100 text-blue-600 rounded-full font-bold text-sm shadow-sm hover:bg-blue-50 transition">
          ⬅ Back to Home
        </button>
      </header>

      {/* MAIN CONTENT */}
      <main className="max-w-7xl mx-auto py-16 px-6">
        <h2 className="text-4xl font-black text-slate-900 mb-2">My Saved Journeys</h2>
        <p className="text-slate-500 font-bold mb-12">Manage your personalized travel itineraries.</p>

        {loading ? (
          <div className="flex justify-center mt-20"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div></div>
        ) : trips.length === 0 ? (
          // EMPTY STATE
          <div className="text-center py-20 bg-white rounded-[30px] border border-blue-50 shadow-sm">
            <div className="text-6xl mb-4">✈️</div>
            <h3 className="text-2xl font-black text-slate-900 mb-2">No trips found</h3>
            <p className="text-slate-400 mb-8">Try creating and saving a new trip!</p>
            <button onClick={() => navigate('/')} className="px-8 py-3 bg-blue-600 text-white font-bold rounded-full shadow-lg hover:shadow-blue-200 hover:-translate-y-1 transition">
              Create New Trip ➜
            </button>
          </div>
        ) : (
          // TRIP GRID
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {trips.map((trip, index) => (
              <div key={index} className="bg-white rounded-[24px] overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-blue-100 transition duration-500 border border-blue-50 group cursor-pointer"
                   onClick={() => navigate('/result', { state: { tripData: trip.itinerary } })}> 
                
                {/* Image Section */}
                <div className="h-48 overflow-hidden relative">
                  <img 
                    src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=800" 
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-700" 
                    alt={trip.destination} 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                    <h3 className="text-2xl font-black text-white">{trip.destination}</h3>
                  </div>
                </div>

                {/* Details Section */}
                <div className="p-6">
                  <div className="flex justify-between items-center mb-4">
                     <span className="bg-blue-50 text-blue-600 text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider">
                       {trip.itinerary?.days?.length || 0} Days
                     </span>
                     <span className="text-slate-400 text-xs font-bold">Planned by AI</span>
                  </div>
                  <button className="w-full py-3 bg-slate-50 text-slate-700 font-bold rounded-xl group-hover:bg-blue-600 group-hover:text-white transition">
                    View Details ➜
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default MyTrips;