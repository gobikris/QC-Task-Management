import { BrowserRouter, Routes, Route } from "react-router-dom";

import TaskListPage from "@/pages/taskList";
import TaskDetailPage from "@/pages/tasks/TaskDetailPage";
import TaskReportPage from "@/pages/TaskReportPage";
import AppLayout from "@/layout/AppLayout";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<TaskListPage />} />
          <Route path="/task/:id" element={<TaskDetailPage />} />
          <Route path="/tasks/:id" element={<TaskDetailPage />} />
          <Route path="/task/:id/report" element={<TaskReportPage />} />
          <Route path="/reports" element={<TaskReportPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
