import { Badge } from "@/components/ui/badge";

export function StatusBadge({ status }: { status: string }) {
  if (status === "PENDING") {
    return (
      <Badge className="bg-yellow-100 hover:bg-yellow-200 text-yellow-800 border-yellow-300">
        Pending
      </Badge>
    );
  }
  
  if (status === "ASSIGNED") {
    return (
      <Badge className="bg-blue-100 hover:bg-blue-200 text-blue-800 border-blue-300">
        Assigned
      </Badge>
    );
  }
  
  if (status === "COMPLETED") {
    return (
      <Badge className="bg-green-500 hover:bg-green-600 text-white border-green-600">
        Completed
      </Badge>
    );
  }
  
  if (status === "APPROVED" ) {
    return (
      <Badge className="bg-green-500 hover:bg-green-600 text-white border-green-600">
        Approved
      </Badge>
    );
  }
  
  if (status === "REJECTED") {
    return (
      <Badge className="bg-red-500 hover:bg-red-600 text-white border-red-600">
        Rejected
      </Badge>
    );
  }

  return <Badge>{status}</Badge>;
}
