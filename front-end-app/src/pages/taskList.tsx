import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Button } from "@/components/ui/button";
import { api } from "@/api/apiClient";
import { StatusBadge } from "@/components/status-badge/StatusBadge";
import { CreateTaskDialog } from "@/components/tasks/CreateTaskDialog";
import { Spinner } from "@/components/ui/spinner";
import { UnifiedFilter } from "@/components/filters/UnifiedFilter";
import { useFilter, useFilterState } from "@/hooks/useFilter";
import { STATUS_OPTIONS } from "@/constants/status";
import type { Task } from "@/services/taskApi";
import { CircularProgress } from "@/components/CircularProgress";

export default function TaskListPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);

  const {
    searchTerm,
    setSearchTerm,
    selectedStatus,
    setSelectedStatus,
    filterOptions
  } = useFilterState();

  const filteredTasks = useFilter(tasks, filterOptions);

  const getProcessedCount = (task: Task) => {
    return task.checklistItems.filter(item => item.status === "APPROVED" || item.status === "REJECTED").length;
  };

  const getRejectedCount = (task: Task) => {
    return task.checklistItems.filter(item => item.status === "REJECTED").length;
  };

  const fetchTasks = async () => {
    try {
      const res = await api.get("/qc-task");
      setTasks(res.data);
    } catch (err) {
      console.error("Error fetching tasks:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleTaskCreated = () => {
    fetchTasks();
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="flex items-center gap-3">
          <Spinner className="size-6 text-gray-600" />
          <span className="text-lg text-gray-600">Loading tasks...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-full mx-auto">
        <div className="mb-6 sm:mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">QC Tasks</h1>
              <p className="text-gray-600 mt-1 sm:mt-2">Manage and track quality control tasks</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <UnifiedFilter
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                selectedStatus={selectedStatus}
                onStatusChange={setSelectedStatus}
                statusOptions={STATUS_OPTIONS}
                onAddClick={() => setCreateDialogOpen(true)}
                showAddButton={true}
                addButtonText="Add Task"
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto">
            <Table className="min-w-full">
              <TableHeader className="bg-gray-100">
                <TableRow>
                  <TableHead className="font-semibold text-gray-700 py-3 px-3 sm:py-4 sm:px-4 text-sm sm:text-base whitespace-nowrap">Title</TableHead>
                  <TableHead className="font-semibold text-gray-700 py-3 px-3 sm:py-4 sm:px-4 text-sm sm:text-base whitespace-nowrap">Status</TableHead>
                  <TableHead className="font-semibold text-gray-700 py-3 px-3 sm:py-4 sm:px-4 text-sm sm:text-base whitespace-nowrap">Checklist Items</TableHead>
                  <TableHead className="font-semibold text-gray-700 py-3 px-3 sm:py-4 sm:px-4 text-sm sm:text-base whitespace-nowrap">Progress</TableHead>
                  <TableHead className="font-semibold text-gray-700 py-3 px-3 sm:py-4 sm:px-4 text-sm sm:text-base whitespace-nowrap">Created At</TableHead>
                  <TableHead className="font-semibold text-gray-700 py-3 px-3 sm:py-4 sm:px-4 text-sm sm:text-base whitespace-nowrap">Action</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {filteredTasks.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-6 sm:py-8 text-gray-500 text-sm sm:text-base">
                      No tasks found. {searchTerm || selectedStatus ? "Try adjusting your search or filter." : "Create a new task to get started."}
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredTasks.map((task: Task) => {
                    const rejectedCount = getRejectedCount(task);
                    const processedCount = getProcessedCount(task);
                    const totalItems = task.checklistItems.length;

                    let progressColor: "green" | "yellow" | "red" | "blue" = "blue";
                    if (processedCount === 0) {
                      progressColor = "blue";
                    } else if (processedCount === totalItems && rejectedCount === 0) {
                      progressColor = "green";
                    } else if (processedCount === totalItems && rejectedCount > 0) {
                      progressColor = "red";
                    } else {
                      progressColor = "yellow";
                    }

                    return (
                    <TableRow
                      key={task.id}
                      className="border-b hover:bg-gray-50 transition-colors"
                    >
                      <TableCell className="py-3 px-4 font-medium text-gray-800 text-sm whitespace-nowrap">
                        {task.title}
                      </TableCell>
                      <TableCell className="py-3 px-4 text-sm whitespace-nowrap">
                        <StatusBadge status={task.status} />
                      </TableCell>
                      <TableCell className="py-3 px-4 text-gray-600 text-sm whitespace-nowrap">
                        {totalItems} items
                      </TableCell>
                      <TableCell className="py-3 px-4 text-sm whitespace-nowrap">
                        {totalItems > 0 ? (
                          <CircularProgress
                            value={processedCount}
                            total={totalItems}
                            size={50}
                            color={progressColor}
                          />
                        ) : (
                          <span className="text-gray-400 text-sm">No items</span>
                        )}
                      </TableCell>
                      <TableCell className="py-3 px-4 text-gray-600 text-sm whitespace-nowrap">
                        {task.createdAt ? new Date(task.createdAt).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        }) : '—'}
                      </TableCell>
                      <TableCell className="py-3 px-4 text-sm whitespace-nowrap">
                        <Link to={`/task/${task.id}`}>
                          <Button size="sm" variant="outline">
                            View Details
                          </Button>
                        </Link>
                      </TableCell>
                    </TableRow>
                  );
                  })
                )}
              </TableBody>
            </Table>
          </div>
        </div>

        <CreateTaskDialog
          open={createDialogOpen}
          onOpenChange={setCreateDialogOpen}
          onSuccess={handleTaskCreated}
        />
      </div>
  );
}
