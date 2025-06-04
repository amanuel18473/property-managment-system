import axiosInstance from "@/lib/axios-instance";
import { User } from "@/types/user.type";

export interface CreateAgentData {
  fullName: string;
  email: string;
  phoneNumber: string;
  role: "agent";
  password?: string;
}

export interface Agent extends Omit<User, 'phoneNumber'> {
  role: "agent";
  phoneNumber?: string;
}

export interface GetAgentsResponse {
  success: boolean;
  users: Agent[];
}

export const createAgent = async (data: CreateAgentData): Promise<Agent> => {
  try {
    const response = await axiosInstance.post("/auth/agent/users", {
      fullName: data.fullName,
      email: data.email,
      phoneNumber: data.phoneNumber,
      role: "agent",
      password: data.password || "agent123"
    });
    return response.data;
  } catch (error: any) {
    // Handle 409 Conflict status code
    if (error.response?.status === 409) {
      throw new Error("EMAIL_EXISTS");
    }

    // Handle other error messages
    const errorMessage = error.response?.data?.message || error.response?.data?.error || error.message;
    throw new Error(errorMessage || "Failed to create agent");
  }
};

export const getAgents = async (): Promise<Agent[]> => {
  try {
    const response = await axiosInstance.get<GetAgentsResponse>("/auth/agent/users");
    return response.data.users;
  } catch (error: any) {
    if (error.response?.data?.message) {
      throw new Error(error.response.data.message);
    }
    throw error;
  }
};

export const getAgentById = async (id: string): Promise<Agent> => {
  try {
    const response = await axiosInstance.get<Agent>(`/auth/agent/users/${id}`);
    return response.data;
  } catch (error: any) {
    if (error.response?.data?.message) {
      throw new Error(error.response.data.message);
    }
    throw error;
  }
};

export const updateAgent = async (id: string, data: Partial<CreateAgentData>): Promise<Agent> => {
  try {
    const response = await axiosInstance.patch(`/auth/agent/users/${id}`, data);
    return response.data;
  } catch (error: any) {
    if (error.response?.data?.message) {
      throw new Error(error.response.data.message);
    }
    throw error;
  }
};

export const deleteAgent = async (id: string): Promise<void> => {
  try {
    await axiosInstance.delete(`/auth/agent/users/${id}`);
  } catch (error: any) {
    if (error.response?.data?.message) {
      throw new Error(error.response.data.message);
    }
    throw error;
  }
}; 