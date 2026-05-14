import React, { useState, useEffect } from 'react';
import { Card, Badge, SectionHeader } from './UI';
import { Bell, Clock, CheckCircle, AlertTriangle, Info } from 'lucide-react';
import axios from 'axios';

interface Notification {
  id: number;
  message: string;
  type: 'info' | 'warning' | 'critical';
  isRead: boolean;
  createdAt: string;
}

export const NotificationsPage: React.FC = () => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const response = await axios.get('/api/notifications');
        setNotifications(response.data);
      } catch (error) {
        console.error('Failed to fetch notifications:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchNotifications();
  }, []);

  const markAsRead = async (id: number) => {
    try {
      await axios.put(`/api/notifications/${id}/read`);
      setNotifications(notifications.map(n => n.id === id ? { ...n, isRead: true } : n));
    } catch (error) {
      console.error('Failed to mark notification as read:', error);
    }
  };

  return (
    <div className="space-y-6">
      <SectionHeader 
        title="Notifications" 
        subtitle="Manage your alerts and updates"
      />

      <Card>
        <div className="divide-y divide-slate-100">
          {isLoading ? (
            <div className="py-12 flex justify-center">
              <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : notifications.length === 0 ? (
            <div className="py-12 text-center text-slate-400">
              <Bell className="w-12 h-12 mx-auto mb-4 opacity-10" />
              <p className="text-sm">No notifications yet.</p>
            </div>
          ) : (
            notifications.map((n) => (
              <div 
                key={n.id} 
                className={`py-6 flex gap-4 items-start transition-colors ${n.isRead ? 'opacity-60' : 'bg-blue-50/30'}`}
              >
                <div className={`p-2 rounded-lg ${
                  n.type === 'critical' ? 'bg-red-100 text-red-600' :
                  n.type === 'warning' ? 'bg-amber-100 text-amber-600' :
                  'bg-blue-100 text-blue-600'
                }`}>
                  {n.type === 'critical' ? <AlertTriangle className="w-4 h-4" /> :
                   n.type === 'warning' ? <Clock className="w-4 h-4" /> :
                   <Info className="w-4 h-4" />}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <p className={`text-sm ${n.isRead ? 'text-slate-600' : 'text-slate-900 font-bold'}`}>
                      {n.message}
                    </p>
                    <span className="text-[10px] text-slate-400 font-mono">
                      {new Date(n.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  {!n.isRead && (
                    <button 
                      onClick={() => markAsRead(n.id)}
                      className="mt-2 text-[10px] font-bold text-blue-600 hover:text-blue-700 uppercase tracking-widest"
                    >
                      Mark as Read
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </Card>
    </div>
  );
};
