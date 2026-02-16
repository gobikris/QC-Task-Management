import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/status-badge/StatusBadge";
import { ApproveRejectDialog } from "./ApproveRejectDialog";
import { useState } from "react";
import type { ChecklistItem } from "@/services/taskApi";

interface ChecklistTableProps {
  items: ChecklistItem[];
  onUpdate: () => void;
}

export function ChecklistTable({ items, onUpdate }: ChecklistTableProps) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [selectedAction, setSelectedAction] = useState<"approve" | "reject" | null>(null);

  const handleOpenDialog = (itemId: string, action: "approve" | "reject") => {
    setSelectedItemId(itemId);
    setSelectedAction(action);
    setDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setSelectedItemId(null);
    setSelectedAction(null);
  };

  const handleSuccess = () => {
    onUpdate();
  };

  if (items.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        No checklist items found.
      </div>
    );
  }

  return (
    <>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-gray-100 hover:bg-gray-100">
              <TableHead className="font-semibold text-gray-700 py-3 px-4">Check Name</TableHead>
              <TableHead className="font-semibold text-gray-700 py-3 px-4">Status</TableHead>
              <TableHead className="font-semibold text-gray-700 py-3 px-4">Comment</TableHead>
              <TableHead className="font-semibold text-gray-700 py-3 px-4">Image</TableHead>
              <TableHead className="font-semibold text-gray-700 py-3 px-4 text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((item) => (
              <TableRow key={item.id} className="border-b">
                <TableCell className="font-medium py-3 px-4">{item.checkName}</TableCell>
                <TableCell className="py-3 px-4">
                  <StatusBadge status={item.status} />
                </TableCell>
                <TableCell className="max-w-xs py-3 px-4">
                  {item.comment ? (
                    <p className="text-sm text-gray-600 truncate" title={item.comment}>
                      {item.comment}
                    </p>
                  ) : (
                    <span className="text-sm text-gray-400">—</span>
                  )}
                </TableCell>
                <TableCell className="py-3 px-4">
                  {item.imageUrl ? (
                    <div className="flex items-center gap-2">
                      <img
                        src={item.imageUrl}
                        alt={item.checkName}
                        className="h-12 w-12 object-cover rounded border cursor-pointer"
                        onClick={() => window.open(item.imageUrl, "_blank")}
                      />
                      <a
                        href={item.imageUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline text-sm"
                      >
                        View
                      </a>
                    </div>
                  ) : (
                    <span className="text-sm text-gray-400">—</span>
                  )}
                </TableCell>
                <TableCell className="text-right py-3 px-4">
                  {item.status === "PENDING" ? (
                    <div className="flex justify-end gap-2">
                      <Button
                        size="sm"
                        variant="default"
                        onClick={() => handleOpenDialog(item.id, "approve")}
                      >
                        Approve
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleOpenDialog(item.id, "reject")}
                      >
                        Reject
                      </Button>
                    </div>
                  ) : (
                    <span className="text-sm text-gray-400">—</span>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {selectedItemId && selectedAction && (
        <ApproveRejectDialog
          open={dialogOpen}
          onOpenChange={setDialogOpen}
          checklistItemId={selectedItemId}
          action={selectedAction}
          onSuccess={handleSuccess}
        />
      )}
    </>
  );
}

