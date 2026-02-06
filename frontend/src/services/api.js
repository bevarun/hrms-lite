import axios from "axios";

// All requests will be proxied by Nginx to FastAPI
const api = axios.create({
  baseURL: "/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Employee API functions
export const employeeAPI = {
  getAll: async (search = "") => {
    const params = search ? { search } : {};
    const response = await api.get("/employees", { params });
    return response.data;
  },

  create: async (employeeData) => {
    const response = await api.post("/employees", employeeData);
    return response.data;
  },

  delete: async (employeeId) => {
    await api.delete(`/employees/${employeeId}`);
  },
};

// Attendance API functions
export const attendanceAPI = {
  mark: async (attendanceData) => {
    const response = await api.post("/attendance", attendanceData);
    return response.data;
  },

  getHistory: async (filters = {}) => {
    const response = await api.get("/attendance", { params: filters });
    return response.data;
  },

  getByEmployee: async (employeeId) => {
    const response = await api.get(`/attendance/${employeeId}`);
    return response.data;
  },
};

export default api;
