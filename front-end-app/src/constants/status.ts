// Define status options for filtering
export const STATUS_OPTIONS = [
  { value: "PENDING", label: "Pending" },
  { value: "ASSIGNED", label: "Assigned" },
  { value: "COMPLETED", label: "Completed" },
];

// Define status values as constants
export const TASK_STATUS = {
  PENDING: "PENDING" as const,
  ASSIGNED: "ASSIGNED" as const,
  COMPLETED: "COMPLETED" as const,
};