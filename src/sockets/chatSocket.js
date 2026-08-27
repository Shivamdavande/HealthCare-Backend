const Message = require('../models/Message');
const Appointment = require('../models/Appointment');
const jwt = require('jsonwebtoken');

const initializeChatSocket = (io) => {
  // Middleware to authenticate socket connection
  io.use((socket, next) => {
    try {
      const token = socket.handshake.auth.token;
      if (!token) return next(new Error('Authentication error'));
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      socket.user = decoded;
      next();
    } catch (err) {
      next(new Error('Authentication error'));
    }
  });

  io.on('connection', (socket) => {
    console.log(`User connected to chat: ${socket.user.userId}`);

    // Join a room specific to an appointment
    socket.on('join_chat', async (appointmentId) => {
      // Basic security check to ensure user is part of the appointment
      const appointment = await Appointment.findById(appointmentId);
      if (appointment && (appointment.patient.toString() === socket.user.userId || appointment.doctor.toString() === socket.user.userId)) {
        socket.join(appointmentId);
        console.log(`User ${socket.user.userId} joined chat ${appointmentId}`);
      }
    });

    socket.on('send_message', async (data) => {
      const { appointmentId, content } = data;
      
      try {
        const message = await Message.create({
          appointment: appointmentId,
          sender: socket.user.userId,
          content
        });

        // Broadcast to the room
        io.to(appointmentId).emit('receive_message', message);
      } catch (error) {
        console.error('Message save error:', error);
      }
    });

    socket.on('disconnect', () => {
      console.log(`User disconnected from chat: ${socket.user.userId}`);
    });
  });
};

module.exports = initializeChatSocket;
