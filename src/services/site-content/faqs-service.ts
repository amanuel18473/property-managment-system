import axiosInstance from "@/lib/axios-instance";
import { Faq } from "@/types/site-content/faq.type";

// ✅ Get all FAQs
export const getFaqs = async (): Promise<Faq[]> => {
  const res = await axiosInstance.get("/faqs");
  return res.data;
};

// ✅ Get one FAQ by ID
export const getFaqById = async (id: string): Promise<Faq> => {
  const res = await axiosInstance.get(`/faqs/${id}`);
  return res.data;
};

// ✅ Create FAQ
export const createFaq = async (faq: Faq): Promise<Faq> => {
  const res = await axiosInstance.post("/faqs", faq);
  return res.data;
};

// ✅ Update FAQ
export const updateFaq = async (id: string, faq: Faq): Promise<Faq> => {
  const res = await axiosInstance.put(`/faqs/${id}`, faq);
  return res.data;
};

// ✅ Delete FAQ
export const deleteFaq = async (id: string): Promise<{ message: string }> => {
  const res = await axiosInstance.delete(`/faqs/${id}`);
  return res.data;
};
