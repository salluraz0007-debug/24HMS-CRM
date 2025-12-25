import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type InsertWorker, type Worker } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";

export function useWorkers() {
  return useQuery({
    queryKey: [api.workers.list.path],
    queryFn: async () => {
      const res = await fetch(api.workers.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch workers");
      return await res.json() as Worker[]; // Using 'as Worker[]' because API returns any[] in schema for now
    },
  });
}

export function useCreateWorker() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: InsertWorker) => {
      const res = await fetch(api.workers.create.path, {
        method: api.workers.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to create worker profile");
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.workers.list.path] });
      toast({ title: "Success", description: "Worker profile created successfully" });
    },
    onError: (err) => {
      toast({ variant: "destructive", title: "Error", description: err.message });
    },
  });
}

export function useUpdateWorker() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async ({ id, ...updates }: { id: number } & Partial<InsertWorker>) => {
      // Need to construct URL manually since it has :id param
      const url = api.workers.update.path.replace(':id', id.toString());
      const res = await fetch(url, {
        method: api.workers.update.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to update worker profile");
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.workers.list.path] });
      toast({ title: "Updated", description: "Worker profile updated" });
    },
    onError: (err) => {
      toast({ variant: "destructive", title: "Error", description: err.message });
    },
  });
}
