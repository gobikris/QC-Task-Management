import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/status-badge/StatusBadge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { taskApi, type QCReport, type Task } from "@/services/taskApi";
import { api } from "@/api/apiClient";
import { Spinner } from "@/components/ui/spinner";
import { useToast } from "@/components/ui/use-toast";
import { Printer, FileText } from "lucide-react";
import { UnifiedFilter } from "@/components/filters/UnifiedFilter";
import { useFilter, useFilterState } from "@/hooks/useFilter";
import { STATUS_OPTIONS } from "@/constants/status";

export default function TaskReportPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [report, setReport] = useState<QCReport | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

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

  useEffect(() => {
    const fetchData = async () => {
      if (!id) {
        // Fetch all tasks for the reports list
        try {
          setLoading(true);
          const res = await api.get<Task[]>("/qc-task");
          setTasks(res.data);
        } catch (err) {
          toast({
            variant: "destructive",
            title: "Error",
            description: err instanceof Error ? err.message : "Failed to load tasks",
          });
        } finally {
          setLoading(false);
        }
        return;
      }

      // Fetch specific report
      try {
        setLoading(true);
        const reportData = await taskApi.getReport(id);
        setReport(reportData);
      } catch (err) {
        toast({
          variant: "destructive",
          title: "Error",
          description: err instanceof Error ? err.message : "Failed to load report",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id, toast]);

  const handlePrint = () => {
    window.print();
  };

  const formatDate = (dateString: string) => {
    try {
      return new Date(dateString).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return dateString;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="flex items-center gap-3">
          <Spinner className="size-6 text-gray-600" />
          <span className="text-lg text-gray-600">Loading report...</span>
        </div>
      </div>
    );
  }

  // Show tasks list when no ID is provided
  if (!id) {
    return (
      <div className="w-full max-w-full mx-auto space-y-6">
        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2">QC Reports</h1>
          <p className="text-gray-600">Select a task to view its detailed report</p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center min-h-[60vh]">
            <div className="flex items-center gap-3">
              <Spinner className="size-6 text-gray-600" />
              <span className="text-lg text-gray-600">Loading tasks...</span>
            </div>
          </div>
        ) : (
          <>
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <UnifiedFilter
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                selectedStatus={selectedStatus}
                onStatusChange={setSelectedStatus}
                statusOptions={STATUS_OPTIONS}
              />
            </div>
            
            {filteredTasks.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500 mb-4">
                  No tasks found. {searchTerm || selectedStatus ? "Try adjusting your search or filter." : "No tasks available."}
                </p>
                <Button onClick={() => navigate("/")} variant="outline">
                  Go to Tasks
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredTasks.map((task) => (
                  <Card key={task.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <CardTitle className="text-lg font-semibold pr-2">{task.title}</CardTitle>
                        <StatusBadge status={task.status} />
                      </div>
                      {task.description && (
                        <CardDescription className="mt-2 line-clamp-2">
                          {task.description}
                        </CardDescription>
                      )}
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between">
                        <div className="text-sm text-gray-600">
                          <span className="font-medium">{task.checklistItems?.length || 0}</span> checklist items
                        </div>
                        <Button
                          onClick={() => navigate(`/task/${task.id}/report`)}
                          size="sm"
                        >
                          <FileText className="size-4 mr-2" />
                          Get Report
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    );
  }

  if (!report) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">Report not found</h2>
          <p className="text-gray-600 mb-4">The report for this task could not be loaded.</p>
          <Button onClick={() => navigate("/")} variant="outline">
            Back to Tasks
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-full mx-auto space-y-6 print:space-y-4">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 print:flex-col print:gap-4">
        <div className="flex-1 min-w-0">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-3 print:text-2xl break-words">{report.title}</h1>
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-sm text-gray-600">
            <div className="break-words">
              <span className="font-medium">Created:</span> {formatDate(report.createdAt)}
            </div>
            <div className="flex items-center gap-2">
              <span className="font-medium whitespace-nowrap">Result:</span>
              <StatusBadge status={report.finalResult} />
            </div>
          </div>
        </div>
        <div className="flex gap-2 print:hidden shrink-0">
          <Button onClick={() => navigate(`/task/${id}`)} variant="outline" size="sm">
            Back to Task
          </Button>
          <Button onClick={handlePrint} size="sm">
            <Printer className="size-4 mr-2" />
            Print
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 print:grid-cols-4 print:gap-2">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-xs sm:text-sm font-medium text-gray-600">Total Items</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl sm:text-3xl font-bold text-gray-800">{report.summary.total}</div>
          </CardContent>
        </Card>

        <Card className="border-green-200 bg-green-50">
          <CardHeader className="pb-3">
            <CardTitle className="text-xs sm:text-sm font-medium text-green-700">Approved</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl sm:text-3xl font-bold text-green-700">{report.summary.approved}</div>
          </CardContent>
        </Card>

        <Card className="border-red-200 bg-red-50">
          <CardHeader className="pb-3">
            <CardTitle className="text-xs sm:text-sm font-medium text-red-700">Rejected</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl sm:text-3xl font-bold text-red-700">{report.summary.rejected}</div>
          </CardContent>
        </Card>

        <Card className="border-yellow-200 bg-yellow-50">
          <CardHeader className="pb-3">
            <CardTitle className="text-xs sm:text-sm font-medium text-yellow-700">Pending</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl sm:text-3xl font-bold text-yellow-700">{report.summary.pending}</div>
          </CardContent>
        </Card>
      </div>

      {/* Checklist Table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg sm:text-xl">Checklist Items</CardTitle>
          <CardDescription className="text-sm">
            Detailed breakdown of all quality control checks
          </CardDescription>
        </CardHeader>
        <CardContent>
          {report.checklistItems.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              No checklist items found.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-100 hover:bg-gray-100">
                    <TableHead className="font-semibold text-gray-700 py-3 px-4 whitespace-nowrap">Check Name</TableHead>
                    <TableHead className="font-semibold text-gray-700 py-3 px-4 whitespace-nowrap">Status</TableHead>
                    <TableHead className="font-semibold text-gray-700 py-3 px-4 whitespace-nowrap">Comment</TableHead>
                    <TableHead className="font-semibold text-gray-700 py-3 px-4 whitespace-nowrap print:hidden">Image</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {report.checklistItems.map((item) => (
                    <TableRow key={item.id} className="border-b">
                      <TableCell className="font-medium py-3 px-4 whitespace-nowrap">{item.checkName}</TableCell>
                      <TableCell className="py-3 px-4 whitespace-nowrap">
                        <StatusBadge status={item.status} />
                      </TableCell>
                      <TableCell className="max-w-[200px] sm:max-w-md py-3 px-4">
                        {item.comment ? (
                          <p className="text-sm text-gray-600 truncate" title={item.comment}>{item.comment}</p>
                        ) : (
                          <span className="text-sm text-gray-400">—</span>
                        )}
                      </TableCell>
                      <TableCell className="print:hidden py-3 px-4 whitespace-nowrap">
                        {item.imageUrl ? (
                          <div className="flex items-center gap-2">
                            <img
                              src={item.imageUrl}
                              alt={item.checkName}
                              className="h-12 w-12 sm:h-16 sm:w-16 object-cover rounded border cursor-pointer hover:opacity-80 transition-opacity"
                              onClick={() => window.open(item.imageUrl, "_blank")}
                            />
                            <a
                              href={item.imageUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-blue-600 hover:underline text-sm whitespace-nowrap"
                            >
                              View
                            </a>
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
          )}
        </CardContent>
      </Card>

      {/* Print-only footer */}
      <div className="hidden print:block mt-8 pt-4 border-t text-sm text-gray-600 text-center">
        <p>Generated on {new Date().toLocaleString()}</p>
      </div>
    </div>
  );
}
