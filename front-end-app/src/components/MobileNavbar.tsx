import React from "react";
import { Menu, CheckSquare, Clipboard, BarChart3 } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";

// Menu items for the mobile navbar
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

export function MobileNavbar() {
  const location = useLocation();
  const [open, setOpen] = React.useState(false);

  const isActive = (url: string) => {
    if (url === "/") {
      return location.pathname === "/" || location.pathname.startsWith("/task");
    }
    return location.pathname === url || location.pathname.startsWith(url);
  };

  const handleNavigation = () => {
    setOpen(false);
  };

  return (
    <div className="md:hidden fixed top-0 left-0 right-0 z-50 bg-background border-b">
      <div className="flex items-center justify-between h-14 px-4">
        <div className="flex items-center gap-2">
          <CheckSquare className="size-6" />
          <span className="font-semibold text-lg">QC Module</span>
        </div>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon">
              <Menu className="size-5" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[300px] sm:w-[400px]">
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
                        onClick={handleNavigation}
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
          </SheetContent>
        </Sheet>
      </div>
    </div>
  );
}
