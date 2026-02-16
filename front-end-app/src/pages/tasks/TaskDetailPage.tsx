import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/status-badge/StatusBadge";
import { ChecklistTable } from "@/components/tasks/ChecklistTable";
import { AddChecklistDialog } from "@/components/tasks/AddChecklistDialog";
import { Spinner } from "@/components/ui/spinner";
import { taskApi, type Task } from "@/services/taskApi";
import { useToast } from "@/components/ui/use-toast";
import { Plus } from "lucide-react";

export default function TaskDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);
  const [isCompleting, setIsCompleting] = useState(false);
  const [addChecklistDialogOpen, setAddChecklistDialogOpen] = useState(false);

  const fetchTask = async () => {
    if (!id) return;

    try {
      setLoading(true);
      const taskData = await taskApi.getTask(id);
      setTask(taskData);
    } catch (err) {
      toast({
        variant: "destructive",
        title: "Error",
        description: err instanceof Error ? err.message : "Failed to load task details",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTask();
  }, [id]);

  const handleCompleteTask = async () => {
    if (!id) return;

    setIsCompleting(true);
    try {
      await taskApi.completeTask(id);
      toast({
        variant: "success",
        title: "Success",
        description: "Task marked as completed",
      });
      await fetchTask();
    } catch (err) {
      toast({
        variant: "destructive",
        title: "Error",
        description: err instanceof Error ? err.message : "Failed to complete task",
      });
    } finally {
      setIsCompleting(false);
    }
  };

  const allItemsApproved =
    task &&
    task.checklistItems &&
    task.checklistItems.length > 0 &&
    task.checklistItems.every((item) => item.status === "APPROVED");

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="flex items-center gap-3">
          <Spinner className="size-6 text-gray-600" />
          <span className="text-lg text-gray-600">Loading task details...</span>
        </div>
      </div>
    );
  }

  if (!task) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">Task not found</h2>
          <Button onClick={() => navigate("/")} variant="outline">
            Back to Tasks
          </Button>
        </div>
      </div>
    );
  }

  const formatDate = (dateString?: string) => {
    if (!dateString) return "—";
    try {
      return new Date(dateString).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    } catch {
      return dateString;
    }
  };

  return (
    <div className="w-full max-w-full mx-auto space-y-6">
      {/* Task Header */}
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <CardTitle className="text-2xl mb-2">{task.title}</CardTitle>
              {task.description && (
                <CardDescription className="text-base mt-2">
                  {task.description}
                </CardDescription>
              )}
            </div>
            <StatusBadge status={task.status} />
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4 text-sm text-gray-600">
            <div>
              <span className="font-medium">Created:</span> {formatDate(task.createdAt)}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Auto-complete Banner */}
      {allItemsApproved && task.status !== "COMPLETED" && (
        <Card className="border-green-200 bg-green-50">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-green-900 mb-1">
                  All checks approved — Task Ready to Complete
                </h3>
                <p className="text-sm text-green-700">
                  All checklist items have been approved. You can now mark this task as completed.
                </p>
              </div>
              <Button
                onClick={handleCompleteTask}
                disabled={isCompleting}
                className="bg-green-600 hover:bg-green-700"
              >
                {isCompleting ? "Completing..." : "Mark Task Completed"}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Checklist Items Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Checklist Items</CardTitle>
              <CardDescription>
                Review and approve or reject each quality check item.
              </CardDescription>
            </div>
            <Button onClick={() => setAddChecklistDialogOpen(true)} size="sm">
              <Plus className="size-4 mr-2" />
              Add Checklist
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <ChecklistTable items={task.checklistItems} onUpdate={fetchTask} />
        </CardContent>
      </Card>

      {/* Add Checklist Dialog */}
      {id && (
        <AddChecklistDialog
          open={addChecklistDialogOpen}
          onOpenChange={setAddChecklistDialogOpen}
          taskId={id}
          onSuccess={fetchTask}
        />
      )}
    </div>
  );
}

