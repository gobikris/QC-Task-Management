import { AppSidebar } from "@/components/AppSidebar";
import { MobileNavbar } from "@/components/MobileNavbar";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { Outlet } from "react-router-dom";

export default function AppLayout() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="p-6 bg-gray-50 overflow-auto">
        <MobileNavbar />
        <div className="mt-14 md:mt-0">
          <Outlet />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
