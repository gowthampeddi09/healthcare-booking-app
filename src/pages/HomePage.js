import React, { useMemo } from 'react';
import { useAppContext } from '../context/AppContext';
import SearchBar from '../components/SearchBar';
import DoctorCard from '../components/DoctorCard';

const HomePage = () => {
  const { doctors, searchTerm } = useAppContext();

  const filteredDoctors = useMemo(() => {
    if (!searchTerm.trim()) {
      return doctors;
    }

    const lowerSearchTerm = searchTerm.toLowerCase();
    return doctors.filter(doctor => 
      doctor.name.toLowerCase().includes(lowerSearchTerm) ||
      doctor.specialization.toLowerCase().includes(lowerSearchTerm)
    );
  }, [doctors, searchTerm]);

  return (
    <div>
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Find Your Perfect Doctor
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Book appointments with top-rated healthcare professionals in your area. 
          Quality care is just a click away.
        </p>
      </div>

      <SearchBar />

      {filteredDoctors.length === 0 ? (
        <div className="text-center py-12">
          <svg className="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-gray-500 text-lg">No doctors found matching your search.</p>
          <p className="text-gray-400 mt-2">Try adjusting your search terms</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDoctors.map(doctor => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))}
        </div>
      )}
    </div>
  );
};

export default HomePage;