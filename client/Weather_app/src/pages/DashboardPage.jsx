import React, { useState, useEffect, useContext } from 'react';
import locationService from '../services/locationService';
import { AuthContext } from '../context/AuthContext';
// Import icons for a better UI
import { FaTrash, FaMapMarkerAlt, FaExclamationTriangle } from 'react-icons/fa';

const DashboardPage = () => {
  const [savedLocations, setSavedLocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { token } = useContext(AuthContext);

  useEffect(() => {
    const fetchSavedLocations = async () => {
      try {
        setError('');
        setLoading(true);
        const response = await locationService.getSaved(token);
        setSavedLocations(response.data);
      } catch (err) {
        setError('Could not fetch your saved locations. Please try again later.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchSavedLocations();
    }
  }, [token]);
  
  const handleDelete = async (locationName) => {
    if (!window.confirm(`Are you sure you want to remove ${locationName}?`)) return;

    try {
      const response = await locationService.remove(locationName, token);
      setSavedLocations(response.data.savedLocation);
    } catch (err) {
      setError(`Failed to remove ${locationName}.`);
    }
  };

  // --- Loading State Component ---
  const LoadingState = () => (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
      <p className="text-lg font-semibold text-gray-700">Loading Your Locations...</p>
    </div>
  );

  // --- Empty State Component ---
  const EmptyState = () => (
    <div className="text-center py-12">
      <FaMapMarkerAlt size={48} className="mx-auto text-gray-400 mb-4" />
      <h3 className="text-xl font-semibold text-gray-700">No Locations Saved</h3>
      <p className="text-gray-500 mt-2">Search for a city on the homepage to add one to your dashboard.</p>
    </div>
  );

  return (
    // Use a soft gradient background for a more appealing look
    <div className="min-h-screen bg-gradient-to-b from-blue-100 to-purple-200 p-4 sm:p-8">
      <div className="container mx-auto max-w-4xl">
        <h1 className="text-4xl sm:text-5xl font-bold text-slate-800 mb-8">Your Dashboard</h1>
        
        {/* Main content card with glassmorphism effect */}
        <div className="bg-white/50 backdrop-blur-xl p-6 sm:p-8 rounded-2xl shadow-xl">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Saved Locations</h2>

          {error && (
            <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-md mb-6 flex items-center" role="alert">
              <FaExclamationTriangle className="mr-3" />
              <p>{error}</p>
            </div>
          )}
          
          {loading ? (
            <LoadingState />
          ) : savedLocations.length > 0 ? (
            <ul className="space-y-4">
              {savedLocations.map((location) => (
                <li 
                  key={location} 
                  className="flex justify-between items-center p-4 bg-white/70 rounded-xl shadow-md transition-all duration-300 hover:shadow-lg hover:bg-white"
                >
                  <span className="text-lg font-semibold text-gray-800">{location}</span>
                  <button 
                    onClick={() => handleDelete(location)}
                    className="p-2 rounded-full text-red-500 hover:bg-red-100 hover:text-red-700 transition-colors duration-200"
                    title={`Remove ${location}`}
                  >
                    <FaTrash size={18} />
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState />
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;