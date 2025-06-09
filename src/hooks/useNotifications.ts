import { useEffect, useCallback } from 'react';
import { useNotificationStore } from '@/stores/notificationStore';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/authStore';

interface UseNotificationsOptions {
  isAdmin?: boolean;
  pollingInterval?: number;
}

export const useNotifications = ({ 
  isAdmin = false, 
  pollingInterval = 30000 
}: UseNotificationsOptions = {}) => {
  const router = useRouter();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const {
    notifications,
    unreadCount,
    isLoading,
    error,
    fetchNotifications,
    markAsRead,
    markAllAsRead
  } = useNotificationStore();

  const handleMarkAsRead = useCallback(async (notificationId: string) => {
    try {
      await markAsRead(notificationId);
    } catch (error) {
      console.error('Error marking notification as read:', error);
      if (error instanceof Error && error.message.includes('Please login')) {
        router.push('/login');
      }
    }
  }, [markAsRead, router]);

  const handleMarkAllAsRead = useCallback(async () => {
    try {
      await markAllAsRead();
    } catch (error) {
      console.error('Error marking all notifications as read:', error);
      if (error instanceof Error && error.message.includes('Please login')) {
        router.push('/login');
      }
    }
  }, [markAllAsRead, router]);

  const handleFetchNotifications = useCallback(async () => {
    if (!isAuthenticated) {
      return;
    }
    try {
      await fetchNotifications(isAdmin);
    } catch (error) {
      if (error instanceof Error && error.message.includes('Please login')) {
        router.push('/login');
      }
    }
  }, [fetchNotifications, router, isAuthenticated, isAdmin]);

  useEffect(() => {
    if (!isAuthenticated) {
      return;
    }
    
    // Initial fetch
    handleFetchNotifications();

    // Set up polling
    const interval = setInterval(handleFetchNotifications, pollingInterval);

    // Cleanup
    return () => clearInterval(interval);
  }, [handleFetchNotifications, pollingInterval, isAuthenticated]);

  return {
    notifications,
    unreadCount,
    isLoading,
    error,
    markAsRead: handleMarkAsRead,
    markAllAsRead: handleMarkAllAsRead,
    refresh: handleFetchNotifications
  };
}; 