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
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/use-toast";
import { taskApi } from "@/services/taskApi";
import { uploadImage } from "@/lib/uploadImage";

interface ApproveRejectDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  checklistItemId: string;
  action: "approve" | "reject";
  onSuccess: () => void;
}

export function ApproveRejectDialog({
  open,
  onOpenChange,
  checklistItemId,
  action,
  onSuccess,
}: ApproveRejectDialogProps) {
  const { toast } = useToast();
  const [comment, setComment] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async () => {
    setError(null);

    if (!comment.trim()) {
      setError("Comment is required");
      return;
    }

    if (!imageFile) {
      setError("Image is required");
      return;
    }

    setIsSubmitting(true);

    try {
      // Upload image first
      const imageUrl = await uploadImage(imageFile);

      // Then submit approve/reject
      if (action === "approve") {
        await taskApi.approveChecklistItem(checklistItemId, {
          comment: comment.trim(),
          imageUrl,
        });
      } else {
        await taskApi.rejectChecklistItem(checklistItemId, {
          comment: comment.trim(),
          imageUrl,
        });
      }

      // Reset form
      setComment("");
      setImageFile(null);
      setImagePreview(null);
      onOpenChange(false);
      
      toast({
        variant: "success",
        title: "Success",
        description: `Check ${action === "approve" ? "approved" : "rejected"} successfully`,
      });
      
      onSuccess();
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to submit. Please try again.";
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
      setComment("");
      setImageFile(null);
      setImagePreview(null);
      setError(null);
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(open) => !open && handleClose()}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>
            {action === "approve" ? "Approve Check" : "Reject Check"}
          </DialogTitle>
          <DialogDescription>
            Please provide a comment and upload an image to {action} this check.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="comment">Comment *</Label>
            <Textarea
              id="comment"
              placeholder="Enter your comment..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              disabled={isSubmitting}
              rows={4}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="image">Image *</Label>
            <Input
              id="image"
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              disabled={isSubmitting}
            />
            {imagePreview && (
              <div className="mt-2">
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="max-h-48 w-full rounded-md object-contain border"
                />
              </div>
            )}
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
            disabled={isSubmitting || !comment.trim() || !imageFile}
            variant={action === "approve" ? "default" : "destructive"}
          >
            {isSubmitting ? "Submitting..." : action === "approve" ? "Approve" : "Reject"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

