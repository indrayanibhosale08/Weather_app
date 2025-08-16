import axios from 'axios';

// The base URL for your backend's location-related API endpoints
const API_URL = 'http://localhost:5000/api/locations';

/**
 * Creates an axios instance with the authorization header.
 * This is a helper function to avoid repeating the header logic.
 * @param {string} token - The user's JWT.
 * @returns {object} An axios instance with the token set in the headers.
 */
const getAuthHeaders = (token) => {
  return {
    headers: {
      // The 'Bearer' scheme is a standard for sending JWTs
      Authorization: `Bearer ${token}`,
    },
  };
};

/**
 * Sends a request to the backend to save a new location for the logged-in user.
 * @param {string} locationName - The name of the city to save (e.g., "London").
 * @param {string} token - The user's JWT for authentication.
 * @returns {Promise} An axios promise for the request.
 */
const save = (locationName, token) => {
  if (!token) {
    return Promise.reject(new Error('No token provided. User is not authenticated.'));
  }
  // The backend route will be POST /api/locations
  // The locationName is sent in the request body
  return axios.post(API_URL, { locationName }, getAuthHeaders(token));
};

/**
 * Fetches the list of all saved locations for the currently logged-in user.
 * @param {string} token - The user's JWT for authentication.
 * @returns {Promise} An axios promise for the request.
 */
const getSaved = (token) => {
  if (!token) {
    return Promise.reject(new Error('No token provided. User is not authenticated.'));
  }
  // The backend route will be GET /api/locations
  return axios.get(API_URL, getAuthHeaders(token));
};

/**
 * Sends a request to the backend to remove a location from the user's saved list.
 * @param {string} locationName - The name of the city to remove.
 * @param {string} token - The user's JWT for authentication.
 * @returns {Promise} An axios promise for the request.
 */
const remove = (locationName, token) => {
  if (!token) {
    return Promise.reject(new Error('No token provided. User is not authenticated.'));
  }
  // The backend route will be DELETE /api/locations/:locationName
  // We URI-encode the locationName to handle cities with spaces or special characters.
  return axios.delete(`${API_URL}/${encodeURIComponent(locationName)}`, getAuthHeaders(token));
};

// Export all functions as a single object
const locationService = {
  save,
  getSaved,
  remove,
};

export default locationService;