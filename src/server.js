const app = require('./app');
const http = require('http');
const { Server } = require('socket.io');
const connectDB = require('./config/db');
const initializeChatSocket = require('./sockets/chatSocket');

// Create HTTP server
const server = http.createServer(app);

// Initialize Socket.io
const allowedOrigins = [
  'http://localhost:5173',
  'https://preamganga.vercel.app',
  process.env.CLIENT_URL
].filter(Boolean);

const io = new Server(server, {
  cors: {
    origin: allowedOrigins,
    methods: ['GET', 'POST'],
    credentials: true
  }
});

initializeChatSocket(io);

// Environment variables
const PORT = process.env.PORT || 5000;

// Connect to Database
connectDB().then(() => {
  server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}).catch(err => {
  console.error('Failed to connect to DB', err);
  process.exit(1);
});
