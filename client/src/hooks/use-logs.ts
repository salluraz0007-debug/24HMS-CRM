import { useQuery } from "@tanstack/react-query";
import { api, type SystemLog } from "@shared/routes";

export function useSystemLogs() {
  return useQuery({
    queryKey: [api.logs.list.path],
    queryFn: async () => {
      const res = await fetch(api.logs.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch logs");
      return await res.json() as SystemLog[];
    },
  });
}
