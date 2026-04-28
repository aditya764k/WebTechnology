import { io } from 'socket.io-client';
import { SOCKET_URL } from '../utils/constants';

// Singleton Socket.IO client — connect once, reuse everywhere
let socket = null;

export function getSocket() {
  if (!socket) {
    socket = io(SOCKET_URL, {
      autoConnect: false,
      withCredentials: true,
    });
  }
  return socket;
}

export function connectSocket(userId) {
  const s = getSocket();
  if (!s.connected) {
    s.connect();
    s.on('connect', () => {
      console.log('[Socket] Connected:', s.id);
      s.emit('join', userId);
    });
  }
  return s;
}

export function disconnectSocket() {
  if (socket?.connected) {
    socket.disconnect();
    console.log('[Socket] Disconnected');
  }
}
