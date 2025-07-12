import axiosInstance from '@/lib/axios-instance';
import { AxiosError } from 'axios';
import { useAuthStore } from '@/stores/authStore';

const API_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export interface Notification {
  _id: string;
  user: string;
  recipientType: string;
  type: string;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
  __v?: number;
}

export interface NotificationResponse {
  status: string;
  data: Notification[];
  message?: string;
}

class NotificationService {
  private static instance: NotificationService;
  private baseUrl: string;

  private constructor() {
    this.baseUrl = `${API_URL}/notifications`;
  }

  public static getInstance(): NotificationService {
    if (!NotificationService.instance) {
      NotificationService.instance = new NotificationService();
    }
    return NotificationService.instance;
  }

  private checkAuth(): boolean {
    const isAuthenticated = useAuthStore.getState().isAuthenticated;
    if (!isAuthenticated) {
      throw new Error('Please login to access this route');
    }
    return true;
  }

  // async getAdminNotifications(): Promise<Notification[]> {
  //   try {
  //     this.checkAuth();
  //     const response = await axiosInstance.get<NotificationResponse>(`${this.baseUrl}/admin`);

  //     if (response.data.status === 'success') {
  //       return response.data.data;
  //     }
  //     throw new Error(response.data.message || 'Failed to fetch notifications');
  //   } catch (error) {
  //     if (error instanceof AxiosError) {
  //       if (error.response?.status === 404) {
  //         throw new Error('Notifications endpoint not found. Please check the API configuration.');
  //       }
  //       throw new Error(error.response?.data?.message || 'Failed to fetch notifications');
  //     }
  //     throw error;
  //   }
  // }

  async getUserNotifications(): Promise<Notification[]> {
    try {
      this.checkAuth();
      const response = await axiosInstance.get<NotificationResponse>(`${this.baseUrl}/user`);

      if (response.data.status === 'success') {
        return response.data.data;
      }
      throw new Error(response.data.message || 'Failed to fetch notifications');
    } catch (error) {
      if (error instanceof AxiosError) {
        if (error.response?.status === 404) {
          throw new Error('Notifications endpoint not found. Please check the API configuration.');
        }
        throw new Error(error.response?.data?.message || 'Failed to fetch notifications');
      }
      throw error;
    }
  }

  // async markAsRead(notificationId: string): Promise<void> {
  //   try {
  //     this.checkAuth();
  //     await axiosInstance.patch(
  //       `${this.baseUrl}/${notificationId}/read`
  //     );
  //   } catch (error) {
  //     if (error instanceof AxiosError) {
  //       throw new Error(error.response?.data?.message || 'Failed to mark notification as read');
  //     }
  //     throw error;
  //   }
  // }

  async markAllAsRead(): Promise<void> {
    try {
      this.checkAuth();
      await axiosInstance.patch(
        `${this.baseUrl}/mark-all/read`
      );
    } catch (error) {
      if (error instanceof AxiosError) {
        throw new Error(error.response?.data?.message || 'Failed to mark all notifications as read');
      }
      throw error;
    }
  }
}

export const notificationService = {
  sendMessage: async ({
    itemType,
    item,
    message,
  }: {
    itemType: string;
    item: string;
    message: string;
  }) => {
    const url = '/notifications/send-message';
    const body = { itemType, item, message };
    const res = await axiosInstance.post(url, body);
    return res.data;
  },
  getAdminNotifications: async (params?: { type?: string; itemType?: string }) => {
    let url = '/notifications/admin';
    const searchParams = [];
    if (params?.type) searchParams.push(`type=${encodeURIComponent(params.type)}`);
    if (params?.itemType) searchParams.push(`itemType=${encodeURIComponent(params.itemType)}`);
    if (searchParams.length > 0) url += `?${searchParams.join('&')}`;
    const res = await axiosInstance.get(url);
    return res.data;
  },
  markAsRead: async (notificationId: string): Promise<void> => {
    await axiosInstance.patch(`/notifications/${notificationId}/read`);
  },
  markAllAsRead: async (): Promise<void> => {
    await axiosInstance.patch(`/notifications/mark-all/read`);
  },
}; 