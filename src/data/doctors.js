export const doctorsData = [
  {
    id: '1',
    name: 'Dr. Sarah Johnson',
    specialization: 'Cardiologist',
    profileImage: '/doctors/dr-sarah-johnson.jpg',
    availability: 'available',
    about: 'Dr. Sarah Johnson is a highly experienced cardiologist with over 15 years of practice. She specializes in preventive cardiology and has helped thousands of patients maintain healthy hearts.',
    experience: 15,
    education: ['MD from Harvard Medical School', 'Fellowship in Cardiology at Mayo Clinic'],
    availableSlots: [
      {
        date: '2024-02-01',
        times: ['09:00', '10:00', '11:00', '14:00', '15:00']
      },
      {
        date: '2024-02-02',
        times: ['09:00', '10:00', '11:00', '14:00']
      },
      {
        date: '2024-02-03',
        times: ['10:00', '11:00', '14:00', '15:00', '16:00']
      }
    ],
    rating: 4.8,
    consultationFee: 150
  },
  {
    id: '2',
    name: 'Dr. Michael Chen',
    specialization: 'Pediatrician',
    profileImage: '/doctors/dr-michael-chen.jpg',
    availability: 'available',
    about: 'Dr. Michael Chen is a caring pediatrician who loves working with children. He believes in making doctor visits fun and educational for kids while providing excellent medical care.',
    experience: 12,
    education: ['MD from Johns Hopkins', 'Pediatric Residency at Boston Children\'s Hospital'],
    availableSlots: [
      {
        date: '2024-02-01',
        times: ['09:30', '10:30', '11:30', '14:30', '15:30']
      },
      {
        date: '2024-02-02',
        times: ['09:00', '10:00', '11:00']
      },
      {
        date: '2024-02-03',
        times: ['10:00', '11:00', '14:00', '15:00']
      }
    ],
    rating: 4.9,
    consultationFee: 120
  },
  {
    id: '3',
    name: 'Dr. Emily Davis',
    specialization: 'Dermatologist',
    profileImage: '/doctors/dr-emily-davis.jpg',
    availability: 'booked',
    about: 'Dr. Emily Davis is a board-certified dermatologist specializing in both medical and cosmetic dermatology. She stays updated with the latest treatments and technologies.',
    experience: 10,
    education: ['MD from Stanford University', 'Dermatology Residency at UCLA'],
    availableSlots: [],
    rating: 4.7,
    consultationFee: 180
  },
  {
    id: '4',
    name: 'Dr. James Wilson',
    specialization: 'Orthopedic Surgeon',
    profileImage: '/doctors/dr-james-wilson.jpg',
    availability: 'on-leave',
    about: 'Dr. James Wilson is a renowned orthopedic surgeon with expertise in sports medicine and joint replacement surgeries. He has treated numerous professional athletes.',
    experience: 20,
    education: ['MD from Yale School of Medicine', 'Orthopedic Surgery Fellowship at HSS'],
    availableSlots: [],
    rating: 4.9,
    consultationFee: 200
  },
  {
    id: '5',
    name: 'Dr. Lisa Martinez',
    specialization: 'Psychiatrist',
    profileImage: '/doctors/dr-sarah-johnson.jpg',
    availability: 'available',
    about: 'Dr. Lisa Martinez specializes in anxiety and depression treatment. She combines medication management with therapeutic approaches for holistic mental health care.',
    experience: 8,
    education: ['MD from Columbia University', 'Psychiatry Residency at Mount Sinai'],
    availableSlots: [
      {
        date: '2024-02-01',
        times: ['10:00', '11:00', '14:00', '15:00', '16:00']
      },
      {
        date: '2024-02-02',
        times: ['09:00', '10:00', '11:00', '14:00', '15:00']
      }
    ],
    rating: 4.6,
    consultationFee: 160
  },
  {
    id: '6',
    name: 'Dr. Robert Taylor',
    specialization: 'General Physician',
    profileImage: '/doctors/dr-michael-chen.jpg',
    availability: 'available',
    about: 'Dr. Robert Taylor is your friendly neighborhood doctor with a focus on preventive care and family medicine. He believes in building long-term relationships with his patients.',
    experience: 18,
    education: ['MD from University of Michigan', 'Family Medicine Residency at Mayo Clinic'],
    availableSlots: [
      {
        date: '2024-02-01',
        times: ['09:00', '09:30', '10:00', '10:30', '11:00', '14:00', '14:30', '15:00']
      },
      {
        date: '2024-02-02',
        times: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00']
      },
      {
        date: '2024-02-03',
        times: ['09:00', '10:00', '11:00']
      }
    ],
    rating: 4.8,
    consultationFee: 100
  }
];