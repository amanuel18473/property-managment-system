import axiosInstance from "@/lib/axios-instance";
import { User } from "@/types/user.type";

export interface CreateAgentData {
  fullName: string;
  email: string;
  phoneNumber: string;
  role: "agent";
}

export interface Agent extends User {
  role: "agent";
  phoneNumber: string;
}

export interface GetAgentsResponse {
  status: boolean;
  data: Agent[];
}

export const createAgent = async (data: CreateAgentData): Promise<Agent> => {
  try {
    const response = await axiosInstance.post("/auth/register", {
      fullName: data.fullName,
      email: data.email,
      phoneNumber: data.phoneNumber,
      role: "agent"
    });
    return response.data;
  } catch (error: any) {
    if (error.response?.data?.message) {
      throw new Error(error.response.data.message);
    }
    throw error;
  }
};

export const getAgents = async (): Promise<Agent[]> => {
  try {
    const response = await axiosInstance.get<GetAgentsResponse>("/auth/get-profile", {
      params: { role: "agent" }
    });
    return Array.isArray(response.data.data) ? response.data.data : [response.data.data];
  } catch (error: any) {
    if (error.response?.data?.message) {
      throw new Error(error.response.data.message);
    }
    throw error;
  }
};

export const deleteAgent = async (id: string): Promise<void> => {
  try {
    await axiosInstance.delete(`/auth/${id}`);
  } catch (error: any) {
    if (error.response?.data?.message) {
      throw new Error(error.response.data.message);
    }
    throw error;
  }
}; 