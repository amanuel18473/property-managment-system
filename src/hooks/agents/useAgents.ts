import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createAgent, deleteAgent, getAgents } from "@/services/agent-service";
import { toast } from "sonner";

export const useGetAgents = () => {
  return useQuery({
    queryKey: ["agents"],
    queryFn: getAgents,
  });
};

export const useCreateAgent = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createAgent,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["agents"] });
      toast.success("Agent created successfully");
    },
    onError: (error) => {
      toast.error("Failed to create agent");
      console.error("Create agent error:", error);
    },
  });
};

export const useDeleteAgent = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteAgent,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["agents"] });
      toast.success("Agent deleted successfully");
    },
    onError: (error) => {
      toast.error("Failed to delete agent");
      console.error("Delete agent error:", error);
    },
  });
}; 