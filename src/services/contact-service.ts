import axiosInstance from '@/lib/axios-instance';

export const contactService = {
  sendContact: async ({ name, email, phoneNumber, message }: { name: string; email: string; phoneNumber: string; message: string }) => {
    const url = `/contact`;
    const body = { name, email, phoneNumber, message };
    
    
    const res = await axiosInstance.post(url, body);
    console.log('[contactService] Response:', res.data);
    return res.data;
  },
}; 
