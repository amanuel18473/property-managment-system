import axiosInstance from "@/lib/axios-instance";
import { SocialIcon } from "@/types/site-content/social-icons.type";

export const getSocialIcons = async (type: "machinery" | "property") => {
  if (type) {
    const res = await axiosInstance.get<SocialIcon[]>(
      `/social-icons?type=${type}`
    );
    return res.data;
  }
  const res = await axiosInstance.get<SocialIcon[]>("/social-icons");
  return res.data;
};

export const createSocialIcon = async (data: SocialIcon) => {
  const res = await axiosInstance.post<SocialIcon>("/social-icons", data);
  return res.data;
};

export const updateSocialIcon = async (id: string, data: SocialIcon) => {
  const res = await axiosInstance.put<SocialIcon>(`/social-icons/${id}`, data);
  return res.data;
};

export const deleteSocialIcon = async (id: string) => {
  const res = await axiosInstance.delete(`/social-icons/${id}`);
  return res.data;
};
