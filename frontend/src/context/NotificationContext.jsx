import React, { createContext, useState, useEffect, useContext, useRef } from 'react';
import api from '../api/axiosConfig';
import { notification } from 'antd';
import { AuthContext } from './AuthContext';

export const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);
  const shownIdsRef = useRef(new Set());
  const { user } = useContext(AuthContext);

  const fetchNotifications = async () => {
    if (!user) return;
    try {
      const res = await api.get('/notifications');
      const newNotifications = res.data;
      
      // Toast for new unread notifications
      newNotifications.forEach(n => {
        if (!n.read && !shownIdsRef.current.has(n._id)) {
          notification[n.type || 'info']({
            message: n.title,
            description: n.message,
            placement: 'topRight'
          });
          shownIdsRef.current.add(n._id);
        }
      });
      
      setNotifications(newNotifications);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 10000); // poll every 10s
    return () => clearInterval(interval);
  }, [user]);

  const markAllAsRead = async () => {
    await api.put('/notifications/read');
    fetchNotifications();
  };

  return (
    <NotificationContext.Provider value={{ notifications, fetchNotifications, markAllAsRead }}>
      {children}
    </NotificationContext.Provider>
  );
};
