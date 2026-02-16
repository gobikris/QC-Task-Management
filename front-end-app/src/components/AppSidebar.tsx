import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Clipboard, BarChart3, CheckSquare } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

// Menu items for the sidebar
const menuItems = [
  {
    title: "Tasks",
    url: "/",
    icon: Clipboard,
  },
  {
    title: "Reports",
    url: "/reports",
    icon: BarChart3,
  },
];

export function AppSidebar() {
  const location = useLocation();

  const isActive = (url: string) => {
    if (url === "/") {
      return location.pathname === "/" || location.pathname.startsWith("/task");
    }
    return location.pathname === url || location.pathname.startsWith(url);
  };

  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-lg font-semibold flex items-center gap-2 mb-4">
            <CheckSquare className="size-5" />
            QC Module
          </SidebarGroupLabel>
          <SidebarGroupContent className="mt-2">
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    size="lg"
                    isActive={isActive(item.url)}
                    className="text-base data-[active=true]:bg-gray-200 data-[active=true]:text-gray-900"
                  >
                    <Link to={item.url} className="flex items-center gap-3">
                      {item.icon && <item.icon className="size-5" />}
                      <span className="font-medium">{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}