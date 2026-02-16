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

interface ChecklistItem {
  id: string;
  title: string;
  completed: boolean;
}

interface Task {
  id: string;
  title: string;
  description?: string;
  status: string;
  checklistItems: ChecklistItem[];
}

export default function TaskListPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);

  // Use the custom filter state hook
  const {
    searchTerm,
    setSearchTerm,
    selectedStatus,
    setSelectedStatus,
    filterOptions
  } = useFilterState();

  // Use the custom filter hook to get filtered tasks
  const filteredTasks = useFilter(tasks, filterOptions);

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
    // Refresh the task list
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
              <TableHeader className="bg-gray-100 hidden md:table-header-group">
                <TableRow>
                  <TableHead className="font-semibold text-gray-700 py-3 px-3 sm:py-4 sm:px-4 text-sm sm:text-base">Title</TableHead>
                  <TableHead className="font-semibold text-gray-700 py-3 px-3 sm:py-4 sm:px-4 text-sm sm:text-base">Status</TableHead>
                  <TableHead className="font-semibold text-gray-700 py-3 px-3 sm:py-4 sm:px-4 text-sm sm:text-base">Checklist Items</TableHead>
                  <TableHead className="font-semibold text-gray-700 py-3 px-3 sm:py-4 sm:px-4 text-sm sm:text-base">Action</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {filteredTasks.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center py-6 sm:py-8 text-gray-500 text-sm sm:text-base">
                      No tasks found. {searchTerm || selectedStatus ? "Try adjusting your search or filter." : "Create a new task to get started."}
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredTasks.map((task) => (
                    <TableRow
                      key={task.id}
                      className="border-b hover:bg-gray-50 transition-colors"
                    >
                      {/* Mobile view - collapsed card layout */}
                      <TableCell className="md:hidden p-4">
                        <div className="flex justify-between items-start gap-4">
                          <div className="flex-1 min-w-0">
                            <h3 className="font-medium text-gray-800 truncate mb-2">{task.title}</h3>
                            <div className="flex items-center gap-2 mb-2">
                              <span className="text-xs text-gray-500">Status:</span>
                              <StatusBadge status={task.status} />
                            </div>
                            <div className="text-sm text-gray-600">
                              {task.checklistItems.length} checklist items
                            </div>
                          </div>
                          <div className="shrink-0">
                            <Link to={`/task/${task.id}`}>
                              <Button size="sm" variant="outline" className="text-xs whitespace-nowrap">
                                View Details
                              </Button>
                            </Link>
                          </div>
                        </div>
                      </TableCell>
                      
                      {/* Desktop view - table cells */}
                      <TableCell className="hidden md:table-cell py-3 px-4 font-medium text-gray-800 text-sm">
                        {task.title}
                      </TableCell>
                      <TableCell className="hidden md:table-cell py-3 px-4 text-sm">
                        <StatusBadge status={task.status} />
                      </TableCell>
                      <TableCell className="hidden md:table-cell py-3 px-4 text-gray-600 text-sm">
                        {task.checklistItems.length} items
                      </TableCell>
                      <TableCell className="hidden md:table-cell py-3 px-4 text-sm">
                        <Link to={`/task/${task.id}`}>
                          <Button size="sm" variant="outline">
                            View Details
                          </Button>
                        </Link>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </div>

        {/* Create Task Dialog */}
        <CreateTaskDialog
          open={createDialogOpen}
          onOpenChange={setCreateDialogOpen}
          onSuccess={handleTaskCreated}
        />
      </div>
  );
}
