const mongoose = require('mongoose');
const User = require('./src/models/User');
const DoctorProfile = require('./src/models/DoctorProfile');
const Department = require('./src/models/Department');

const MONGODB_URI = 'mongodb://127.0.0.1:27017/preamganga';

const seedSexologist = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB...');

    const dept = await Department.create({
      name: 'Sexologist',
      description: 'Specialist in sexual health and wellness.',
      imageUrl: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80',
      isActive: true
    });

    const docUser = await User.create({
      email: 'doctor@sexologist.com',
      password: 'random',
      role: 'DOCTOR'
    });

    await DoctorProfile.create({
      user: docUser._id,
      fullName: 'Dr. Vivek Kumar',
      department: dept._id,
      phone: '9876543222',
      gender: 'Male',
      dateOfBirth: '1980-05-15',
      medicalRegistrationNumber: 'MED-SEXO-001',
      qualification: 'MBBS, MD (Psychiatry), Fellowship in Sexual Medicine',
      specialization: 'Sexual Health',
      yearsOfExperience: 15,
      consultationFeeChat: 800,
      consultationFeeVideo: 1500,
      averageRating: 4.7,
      profilePhoto: 'https://randomuser.me/api/portraits/men/45.jpg',
      verificationStatus: 'Verified'
    });

    console.log('Sexologist doctor created successfully!');
    console.log('Email: doctor@sexologist.com');
    console.log('Password: random');
    
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

seedSexologist();
