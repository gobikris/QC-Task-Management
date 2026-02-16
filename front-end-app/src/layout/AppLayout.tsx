import { AppSidebar } from "@/components/AppSidebar";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { Outlet } from "react-router-dom";

export default function AppLayout() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="p-6 bg-gray-50 overflow-auto">
        <Outlet />
      </SidebarInset>
    </SidebarProvider>
  );
}
