require('dotenv').config();
const http   = require('http');
const app    = require('./app');
const socket = require('./config/socket');

// Import DB so the pool is created and validated at startup
require('./config/db');

const PORT = process.env.PORT || 5000;

const server = http.createServer(app);

// Attach Socket.IO — pass same CORS config as Express
socket.init(server, {
  origin:      process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true,
});

server.listen(PORT, () => {
  console.log(`[Server] DKTE Lost & Found API running on http://localhost:${PORT}`);
  console.log(`[Server] Environment: ${process.env.NODE_ENV || 'development'}`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('[Server] SIGTERM received. Shutting down gracefully...');
  server.close(() => process.exit(0));
});
