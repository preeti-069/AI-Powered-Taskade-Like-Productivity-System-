import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { useAuth } from './AuthContext';

const NotificationContext = createContext();

export const useNotifications = () => useContext(NotificationContext);

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);
  const { user } = useAuth();
  const prevNotifIds = useRef(new Set());

  useEffect(() => {
    let intervalId;
    if (user) {
      // Initial fetch and deadline check
      checkDeadlinesAndFetch();
      
      // Poll every 10 seconds
      intervalId = setInterval(() => {
        fetchNotifications();
      }, 10000);
    } else {
      setNotifications([]);
      prevNotifIds.current.clear();
    }

    return () => clearInterval(intervalId);
  }, [user]);

  const checkDeadlinesAndFetch = async () => {
    try {
      await axios.get('/api/notifications/check-deadlines');
      fetchNotifications();
    } catch (error) {
      console.error('Failed to check deadlines', error);
    }
  };

  const fetchNotifications = async () => {
    try {
      const res = await axios.get('/api/notifications');
      const newNotifications = res.data;
      
      // Detect new unread notifications and trigger toast
      if (prevNotifIds.current.size > 0) {
        newNotifications.forEach(notif => {
          if (!notif.read && !prevNotifIds.current.has(notif.id)) {
            // Check message content to style the toast
            if (notif.message.includes('🎉')) {
              toast.success(notif.message, { duration: 4000 });
            } else if (notif.message.includes('⚠️')) {
              toast.error(notif.message, { duration: 5000 });
            } else if (notif.message.includes('⏰')) {
              toast(notif.message, { icon: '⏰', duration: 5000 });
            } else {
              toast.success(notif.message);
            }
          }
        });
      }

      // Update ref
      prevNotifIds.current = new Set(newNotifications.map(n => n.id));
      setNotifications(newNotifications);
    } catch (error) {
      console.error('Failed to fetch notifications', error);
    }
  };

  const markAsRead = async (id) => {
    try {
      const res = await axios.put(`/api/notifications/${id}/read`);
      setNotifications(notifications.map(n => n.id === id ? res.data : n));
    } catch (error) {
      console.error('Failed to mark notification as read', error);
    }
  };

  const markAllAsRead = async () => {
    try {
      await axios.put('/api/notifications/read-all');
      setNotifications(notifications.map(n => ({ ...n, read: true })));
    } catch (error) {
      console.error('Failed to mark all as read', error);
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <NotificationContext.Provider value={{
      notifications,
      unreadCount,
      markAsRead,
      markAllAsRead,
      refreshNotifications: fetchNotifications
    }}>
      {children}
    </NotificationContext.Provider>
  );
};
