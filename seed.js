const mongoose = require('mongoose');
const User = require('./src/models/User');
const DoctorProfile = require('./src/models/DoctorProfile');
const Department = require('./src/models/Department');

// Use the local MongoDB URI
const MONGODB_URI = 'mongodb://127.0.0.1:27017/preamganga';

const seedDatabase = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB for seeding...');

    // Clear existing doctors and departments
    await Department.deleteMany();
    await DoctorProfile.deleteMany();
    await User.deleteMany({ role: 'DOCTOR' });

    // 1. Create Departments
    const cardiology = await Department.create({
      name: 'Cardiology',
      description: 'Heart and cardiovascular system diseases.',
      imageUrl: 'https://images.unsplash.com/photo-1628177142898-93e46e462850?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      isActive: true
    });

    const neurology = await Department.create({
      name: 'Neurology',
      description: 'Disorders of the nervous system.',
      imageUrl: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      isActive: true
    });
    
    const pediatrics = await Department.create({
      name: 'Pediatrics',
      description: 'Medical care of infants, children, and adolescents.',
      imageUrl: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      isActive: true
    });

    // 2. Create Doctors
    // Dr. Sharma - Cardiology
    const drSharmaUser = await User.create({
      email: 'sharma@preamganga.com',
      password: 'password123',
      role: 'DOCTOR'
    });
    
    await DoctorProfile.create({
      user: drSharmaUser._id,
      fullName: 'Dr. Ramesh Sharma',
      department: cardiology._id,
      phone: '9876543210',
      gender: 'Male',
      dateOfBirth: '1975-04-12',
      medicalRegistrationNumber: 'MED-12345',
      qualification: 'MBBS, MD (Cardiology)',
      specialization: 'Interventional Cardiology',
      yearsOfExperience: 18,
      consultationFeeChat: 500,
      consultationFeeVideo: 1000,
      averageRating: 4.8,
      profilePhoto: 'https://randomuser.me/api/portraits/men/32.jpg',
      verificationStatus: 'Verified'
    });

    // Dr. Gupta - Neurology
    const drGuptaUser = await User.create({
      email: 'gupta@preamganga.com',
      password: 'password123',
      role: 'DOCTOR'
    });

    await DoctorProfile.create({
      user: drGuptaUser._id,
      fullName: 'Dr. Sneha Gupta',
      department: neurology._id,
      phone: '9876543211',
      gender: 'Female',
      dateOfBirth: '1982-08-22',
      medicalRegistrationNumber: 'MED-67890',
      qualification: 'MBBS, DM (Neurology)',
      specialization: 'Clinical Neurology',
      yearsOfExperience: 12,
      consultationFeeChat: 600,
      consultationFeeVideo: 1200,
      averageRating: 4.9,
      profilePhoto: 'https://randomuser.me/api/portraits/women/44.jpg',
      verificationStatus: 'Verified'
    });

    console.log('Successfully seeded dummy departments and doctors!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

seedDatabase();
