import axiosInstance from '@/lib/axios-instance';

export const contactService = {
  sendContact: async ({ name, email, phoneNumber, message }: { name: string; email: string; phoneNumber: string; message: string }) => {
    const url = `${process.env.NEXT_PUBLIC_API_URL || ''}/contact`;
    const body = { name, email, phoneNumber, message };
    console.log('[contactService] Sending contact request:', url, body);
    const res = await axiosInstance.post(url, body);
    console.log('[contactService] Response:', res.data);
    return res.data;
  },
}; 