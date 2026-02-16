import { api } from "@/api/apiClient";

export interface ChecklistItem {
  id: string;
  checkName: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
  comment?: string;
  imageUrl?: string;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: "PENDING" | "ASSIGNED" | "COMPLETED";
  checklistItems: ChecklistItem[];
  createdAt?: string;
}

export interface ApproveRejectPayload {
  comment: string;
  imageUrl: string;
}

export interface CreateTaskPayload {
  title: string;
  description?: string;
}

export interface CreateChecklistPayload {
  taskId: string;
  checkName: string;
}

export interface QCReport {
  taskId: string;
  title: string;
  createdAt: string;
  finalResult: "PENDING" | "APPROVED" | "REJECTED" | "COMPLETED";
  checklistItems: ChecklistItem[];
  summary: {
    total: number;
    approved: number;
    rejected: number;
    pending: number;
  };
}

export const taskApi = {
  getTask: async (id: string): Promise<Task> => {
    const response = await api.get<Task>(`/qc-task/${id}`);
    return response.data;
  },

  approveChecklistItem: async (
    id: string,
    payload: ApproveRejectPayload
  ): Promise<void> => {
    await api.patch(`/qc-checklist/${id}/approve`, payload);
  },

  rejectChecklistItem: async (
    id: string,
    payload: ApproveRejectPayload
  ): Promise<void> => {
    await api.patch(`/qc-checklist/${id}/reject`, payload);
  },


  completeTask: async (id: string): Promise<void> => {
    await api.patch(`/qc-task/${id}/complete`);
  },

  createTask: async (payload: CreateTaskPayload): Promise<Task> => {
    const response = await api.post<Task>("/qc-task", payload);
    return response.data;
  },

  createChecklist: async (payload: CreateChecklistPayload): Promise<void> => {
    await api.post("/qc-checklist", payload);
  },

  getReport: async (taskId: string): Promise<QCReport> => {
    const response = await api.get<QCReport>(`/qc-task/${taskId}/report`);
    return response.data;
  },
};

