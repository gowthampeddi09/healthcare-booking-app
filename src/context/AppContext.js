import React, { createContext, useState, useContext } from 'react';
import { doctorsData } from '../data/doctors';

const AppContext = createContext();

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [doctors] = useState(doctorsData);
  const [appointments, setAppointments] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  const bookAppointment = (appointmentData) => {
    const newAppointment = {
      ...appointmentData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    
    setAppointments(prev => [...prev, newAppointment]);
    
    // In a real app, you would update doctor availability here
    // For now, this is just a placeholder for future implementation
    
    return newAppointment;
  };

  const value = {
    doctors,
    appointments,
    bookAppointment,
    searchTerm,
    setSearchTerm
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};