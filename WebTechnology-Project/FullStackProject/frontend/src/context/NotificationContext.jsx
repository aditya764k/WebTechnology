import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';
import api from '../services/api';
import { getSocket } from '../services/socket';
import { useAuth } from './AuthContext';

const NotificationContext = createContext(null);

export function NotificationProvider({ children }) {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount]     = useState(0);
  const [newFoundCount, setNewFoundCount] = useState(0);

  const fetchNotifications = useCallback(async () => {
    if (!user) return;
    try {
      const res = await api.get('/notifications');
      setNotifications(res.data.data || []);
      setUnreadCount(res.data.unreadCount || 0);
    } catch { /* silent */ }
  }, [user]);

  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  // ── Socket event listeners ──────────────────────────────────
  useEffect(() => {
    if (!user) return;
    const socket = getSocket();

    const handleNewFound = (item) => {
      setNewFoundCount((c) => c + 1);
      toast(`📦 New found item: ${item.title}`, { icon: '🔍' });
    };

    const handleMatchRequest = (data) => {
      toast.success(`Match requested on your item: ${data.lostItemTitle}`);
      fetchNotifications();
    };

    const handleMatchStatus = (data) => {
      const icon = data.status === 'approved' ? '✅' : '❌';
      toast(`${icon} Match ${data.status}: ${data.message}`, {
        duration: 6000,
        style: { maxWidth: '400px' },
      });
      fetchNotifications();
    };

    const handleNotification = (data) => {
      setUnreadCount((c) => c + 1);
      toast(data.message, { duration: 5000 });
    };

    socket.on('new_found_item',      handleNewFound);
    socket.on('match_request',       handleMatchRequest);
    socket.on('match_status_update', handleMatchStatus);
    socket.on('notification',        handleNotification);

    return () => {
      socket.off('new_found_item',      handleNewFound);
      socket.off('match_request',       handleMatchRequest);
      socket.off('match_status_update', handleMatchStatus);
      socket.off('notification',        handleNotification);
    };
  }, [user, fetchNotifications]);

  const markRead = async (id) => {
    await api.put(`/notifications/${id}/read`);
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, is_read: true } : n)));
    setUnreadCount((c) => Math.max(0, c - 1));
  };

  const markAllRead = async () => {
    await api.put('/notifications/read-all');
    setNotifications((prev) => prev.map((n) => ({ ...n, is_read: true })));
    setUnreadCount(0);
  };

  const clearNewFoundCount = () => setNewFoundCount(0);

  return (
    <NotificationContext.Provider value={{
      notifications, unreadCount, newFoundCount,
      markRead, markAllRead, clearNewFoundCount, fetchNotifications,
    }}>
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  return useContext(NotificationContext);
}
