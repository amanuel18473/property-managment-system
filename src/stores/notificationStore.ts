import { create } from 'zustand';
import { notificationService, Notification } from '@/services/notificationService';

interface NotificationStore {
  notifications: Notification[];
  unreadCount: number;
  isLoading: boolean;
  error: string | null;
  setNotifications: (notifications: Notification[]) => void;
  markAsRead: (notificationId: string) => Promise<void>;
  markAllAsRead: () => Promise<void>;
  fetchNotifications: () => Promise<void>;
  getUnreadCount: () => number;
}

export const useNotificationStore = create<NotificationStore>((set, get) => ({
  notifications: [],
  unreadCount: 0,
  isLoading: false,
  error: null,
  setNotifications: (notifications) => {
    const unreadCount = notifications.filter(n => !n.isRead).length;
    set({ 
      notifications,
      unreadCount
    });
  },
  markAsRead: async (notificationId) => {
    try {
      // Optimistic update
      set((state) => {
        const updatedNotifications = state.notifications.map(notification =>
          notification._id === notificationId
            ? { ...notification, isRead: true }
            : notification
        );
        const unreadCount = updatedNotifications.filter(n => !n.isRead).length;
        return {
          notifications: updatedNotifications,
          unreadCount
        };
      });

      // API call
      await notificationService.markAsRead(notificationId);
    } catch (error) {
      // Revert on error
      const currentNotifications = get().notifications;
      const unreadCount = currentNotifications.filter(n => !n.isRead).length;
      set((state) => ({
        notifications: currentNotifications,
        unreadCount
      }));
      console.error('Error marking notification as read:', error);
      throw error;
    }
  },
  markAllAsRead: async () => {
    try {
      // Optimistic update
      set((state) => {
        const updatedNotifications = state.notifications.map(notification => ({
          ...notification,
          isRead: true
        }));
        return {
          notifications: updatedNotifications,
          unreadCount: 0
        };
      });

      // API call
      await notificationService.markAllAsRead();
    } catch (error) {
      // Revert on error
      const currentNotifications = get().notifications;
      const unreadCount = currentNotifications.filter(n => !n.isRead).length;
      set((state) => ({
        notifications: currentNotifications,
        unreadCount
      }));
      console.error('Error marking all notifications as read:', error);
      throw error;
    }
  },
  fetchNotifications: async () => {
    try {
      set({ isLoading: true, error: null });
      const notifications = await notificationService.getUserNotifications();
      const unreadCount = notifications.filter(n => !n.isRead).length;
      set({ 
        notifications,
        unreadCount,
        isLoading: false,
        error: null
      });
    } catch (error) {
      console.error('Error fetching notifications:', error);
      // Handle authentication error specifically
      if (error instanceof Error && error.message.includes('Please login')) {
        set({ 
          isLoading: false, 
          error: 'Authentication required',
          notifications: [],
          unreadCount: 0
        });
      } else {
        set({ 
          isLoading: false, 
          error: error instanceof Error ? error.message : 'Failed to fetch notifications'
        });
      }
    }
  },
  getUnreadCount: () => {
    return get().notifications.filter(n => !n.isRead).length;
  }
})); 