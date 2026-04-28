let io;

/**
 * Initialize Socket.IO with the HTTP server.
 * Called once from server.js
 */
function init(server, corsOptions) {
  const { Server } = require('socket.io');
  io = new Server(server, {
    cors: corsOptions,
    pingTimeout: 60000,
  });

  io.on('connection', (socket) => {
    console.log(`[Socket] Client connected: ${socket.id}`);

    // Client joins its personal room by userId so we can emit targeted events
    socket.on('join', (userId) => {
      socket.join(`user_${userId}`);
      console.log(`[Socket] User ${userId} joined room user_${userId}`);
    });

    socket.on('disconnect', () => {
      console.log(`[Socket] Client disconnected: ${socket.id}`);
    });
  });

  return io;
}

/**
 * Return the initialized io instance for use in controllers.
 */
function getIO() {
  if (!io) throw new Error('Socket.IO not initialized — call init() first');
  return io;
}

module.exports = { init, getIO };
