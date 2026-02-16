import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/use-toast";
import { taskApi } from "@/services/taskApi";

interface AddChecklistDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  taskId: string;
  onSuccess: () => void;
}

export function AddChecklistDialog({
  open,
  onOpenChange,
  taskId,
  onSuccess,
}: AddChecklistDialogProps) {
  const { toast } = useToast();
  const [checkListName, setCheckListName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    setError(null);

    if (!checkListName.trim()) {
      setError("Checklist name is required");
      return;
    }

    setIsSubmitting(true);

    try {
      await taskApi.createChecklist({
        taskId: taskId,
        checkName: checkListName.trim(),
      });

      // Reset form
      setCheckListName("");
      onOpenChange(false);
      
      toast({
        variant: "success",
        title: "Success",
        description: "Checklist item added successfully",
      });
      
      onSuccess();
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to add checklist item. Please try again.";
      setError(errorMessage);
      toast({
        variant: "destructive",
        title: "Error",
        description: errorMessage,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    if (!isSubmitting) {
      setCheckListName("");
      setError(null);
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(open) => !open && handleClose()}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Add Checklist Item</DialogTitle>
          <DialogDescription>
            Add a new checklist item to this quality control task.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="taskId">Task ID *</Label>
            <Input
              id="taskId"
              value={taskId}
              disabled
              className="bg-gray-50"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="checkList">Checklist Name *</Label>
            <Input
              id="checkList"
              placeholder="Enter checklist item name..."
              value={checkListName}
              onChange={(e) => setCheckListName(e.target.value)}
              disabled={isSubmitting}
            />
          </div>

          {error && (
            <div className="text-sm text-red-600 bg-red-50 p-2 rounded">
              {error}
            </div>
          )}
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={handleClose}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={isSubmitting || !checkListName.trim()}
          >
            {isSubmitting ? "Adding..." : "Add Checklist"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

