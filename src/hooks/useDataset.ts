import { useQuery } from "@tanstack/react-query";
import { fetchAll } from "@/api/dataset";
import type { DatasetRow } from "@/types/row";

export function useDataset() {
  return useQuery<DatasetRow[]>({
    queryKey: ["dataset"],
    queryFn: fetchAll,
    staleTime: Infinity,
    gcTime: Infinity,
  });
}
