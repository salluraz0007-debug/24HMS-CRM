import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type VideoAccess } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";

export function useVideoAccess() {
  return useQuery({
    queryKey: [api.video.list.path],
    queryFn: async () => {
      const res = await fetch(api.video.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch video access list");
      return await res.json() as VideoAccess[];
    },
  });
}

export function useGrantVideoAccess() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: any) => {
      const res = await fetch(api.video.create.path, {
        method: api.video.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to grant video access");
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.video.list.path] });
      toast({ title: "Access Granted", description: "Client can now join the video interview" });
    },
    onError: (err) => {
      toast({ variant: "destructive", title: "Error", description: err.message });
    },
  });
}
