import React, { createContext, useState } from 'react';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  // Get the token from localStorage when the app starts
  const [token, setToken] = useState(localStorage.getItem('token'));
  
  // This can be expanded later to hold user details like username
  const [user, setUser] = useState(null); 

  // The login function now just saves the token
  const login = (newToken) => {
    localStorage.setItem('token', newToken);
    setToken(newToken);
  };

  // The logout function now just clears the token
  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
    // The redirect will be handled by the component that calls logout
  };

  // The values to be shared with all child components
  const value = {
    token,
    user,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};