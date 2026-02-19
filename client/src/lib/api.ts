import axios from "axios";

const apiBaseURL = import.meta.env.VITE_API_URL
  ? `${import.meta.env.VITE_API_URL.replace(/\/$/, "")}/api`
  : "/api";

const api = axios.create({
  baseURL: apiBaseURL,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("adminToken");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem("adminToken");
      if (window.location.pathname.startsWith("/admin") && !window.location.pathname.endsWith("/login"))
        window.location.href = "/admin/login";
    }
    return Promise.reject(err);
  }
);

export const authApi = {
  login: (username: string, password: string) =>
    api.post<{ token: string; admin: { id: string; username: string; shopName?: string; ownerName?: string } }>(
      "/auth/login",
      { username, password }
    ),
};

export const applicationsApi = {
  create: (data: {
    customer: Record<string, unknown>;
    formType: string;
    urgency?: string;
    notes?: string;
    contactTime?: string;
  }) => api.post("/applications", data),
  getAll: (params?: { status?: string; formType?: string; from?: string; to?: string; urgency?: string }) =>
    api.get("/applications", { params }),
  getById: (id: string) => api.get(`/applications/${id}`),
  track: (query: string) => api.get(`/applications/track/${encodeURIComponent(query)}`),
  updateStatus: (id: string, status: string) =>
    api.patch(`/applications/${id}/status`, { status }),
};

export const customersApi = {
  createOrUpdate: (data: Record<string, unknown>) => api.post("/customers", data),
  getAll: () => api.get("/customers"),
  getByPhone: (phone: string) => api.get(`/customers/${encodeURIComponent(phone)}`),
};

export const analyticsApi = {
  summary: () => api.get<{ total: number; pending: number; inProgress: number; done: number }>("/analytics/summary"),
  charts: () =>
    api.get<{
      byType: { _id: string; count: number }[];
      byDay: { _id: string; count: number }[];
      byStatus: { _id: string; count: number }[];
    }>("/analytics/charts"),
};

export default api;
