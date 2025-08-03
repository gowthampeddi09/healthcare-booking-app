import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import AppointmentForm from '../components/AppointmentForm';

const DoctorProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { doctors } = useAppContext();
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const doctor = doctors.find(d => d.id === id);

  if (!doctor) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-semibold text-gray-900">Doctor not found</h2>
        <button 
          onClick={() => navigate('/')}
          className="mt-4 text-blue-600 hover:text-blue-800"
        >
          Back to home
        </button>
      </div>
    );
  }

  const handleBookingSuccess = (appointment) => {
    setShowBookingForm(false);
    setBookingSuccess(true);
    setTimeout(() => setBookingSuccess(false), 5000);
  };

  const getAvailabilityStatus = () => {
    const statusConfig = {
      available: {
        text: 'Available for appointments',
        color: 'text-green-600',
        bgColor: 'bg-green-50',
        borderColor: 'border-green-200'
      },
      booked: {
        text: 'Currently fully booked',
        color: 'text-red-600',
        bgColor: 'bg-red-50',
        borderColor: 'border-red-200'
      },
      'on-leave': {
        text: 'Currently on leave',
        color: 'text-gray-600',
        bgColor: 'bg-gray-50',
        borderColor: 'border-gray-200'
      }
    };

    return statusConfig[doctor.availability];
  };

  const status = getAvailabilityStatus();

  return (
    <div className="max-w-4xl mx-auto">
      <button
        onClick={() => navigate('/')}
        className="mb-6 flex items-center text-gray-600 hover:text-gray-900"
      >
        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to doctors
      </button>

      {bookingSuccess && (
        <div className="mb-6 bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="flex items-center">
            <svg className="w-5 h-5 text-green-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-green-800 font-medium">
              Appointment booked successfully! You will receive a confirmation email shortly.
            </p>
          </div>
        </div>
      )}

      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="p-8">
          <div className="flex flex-col sm:flex-row items-start space-y-4 sm:space-y-0 sm:space-x-6">
            <div className="flex-shrink-0">
              <div className="w-32 h-32 bg-gray-300 rounded-full flex items-center justify-center overflow-hidden">
                {doctor.profileImage ? (
                  <img 
                    src={doctor.profileImage} 
                    alt={doctor.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                ) : null}
                <div className="w-full h-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white text-3xl font-bold" style={{ display: doctor.profileImage ? 'none' : 'flex' }}>
                  {doctor.name.split(' ').map(n => n[0]).join('')}
                </div>
              </div>
            </div>

            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{doctor.name}</h1>
              <p className="text-xl text-gray-600 mb-4">{doctor.specialization}</p>
              
              <div className="flex flex-wrap gap-4 mb-4">
                <div className="flex items-center text-gray-700">
                  <svg className="w-5 h-5 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  {doctor.experience} years experience
                </div>
                <div className="flex items-center text-gray-700">
                  <svg className="w-5 h-5 mr-2 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  {doctor.rating} rating
                </div>
                <div className="flex items-center text-gray-700">
                  <svg className="w-5 h-5 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  ${doctor.consultationFee} per visit
                </div>
              </div>

              <div className={`inline-flex items-center px-4 py-2 rounded-lg border ${status.bgColor} ${status.borderColor} ${status.color}`}>
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {status.text}
              </div>
            </div>
          </div>

          <div className="mt-8 border-t pt-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">About</h2>
            <p className="text-gray-700 leading-relaxed">{doctor.about}</p>
          </div>

          <div className="mt-8 border-t pt-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Education</h2>
            <ul className="space-y-2">
              {doctor.education.map((edu, index) => (
                <li key={index} className="flex items-start">
                  <svg className="w-5 h-5 mr-2 text-blue-600 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-gray-700">{edu}</span>
                </li>
              ))}
            </ul>
          </div>

          {doctor.availability === 'available' && doctor.availableSlots.length > 0 && (
            <div className="mt-8 border-t pt-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Available Time Slots</h2>
              <div className="space-y-4">
                {doctor.availableSlots.map((slot, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <h3 className="font-medium text-gray-900 mb-2">
                      {new Date(slot.date).toLocaleDateString('en-US', { 
                        weekday: 'long', 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {slot.times.map(time => (
                        <span key={time} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-md text-sm">
                          {time}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mt-8 border-t pt-8">
            {!showBookingForm ? (
              <button
                onClick={() => setShowBookingForm(true)}
                disabled={doctor.availability !== 'available'}
                className={`w-full sm:w-auto px-8 py-3 rounded-lg font-semibold transition-colors duration-200 ${
                  doctor.availability === 'available'
                    ? 'bg-blue-600 text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                {doctor.availability === 'available' ? 'Book Appointment' : 'Not Available'}
              </button>
            ) : (
              <AppointmentForm 
                doctor={doctor} 
                onSuccess={handleBookingSuccess}
                onCancel={() => setShowBookingForm(false)}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorProfile;