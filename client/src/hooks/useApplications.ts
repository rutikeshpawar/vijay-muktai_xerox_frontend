import { useState, useCallback } from "react";
import { applicationsApi } from "@/lib/api";
import type { Application } from "@/types";

export function useApplications(params?: {
  status?: string;
  formType?: string;
  from?: string;
  to?: string;
  urgency?: string;
}) {
  const [data, setData] = useState<Application[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await applicationsApi.getAll(params);
      setData((res.data as Application[]) || []);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Failed to load");
    } finally {
      setLoading(false);
    }
  }, [params?.status, params?.formType, params?.from, params?.to, params?.urgency]);

  return { data, loading, error, refetch };
}

export function useTrackApplication(query: string | null) {
  const [data, setData] = useState<Application | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const track = useCallback(async () => {
    if (!query?.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const res = await applicationsApi.track(query.trim());
      setData(res.data as Application);
    } catch {
      setError("No application found");
      setData(null);
    } finally {
      setLoading(false);
    }
  }, [query]);

  return { data, loading, error, track };
}
