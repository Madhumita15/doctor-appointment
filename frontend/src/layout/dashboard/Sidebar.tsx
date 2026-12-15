"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAppSeletor, useAppDispatch } from "@/services/helper/redux";
import {
  Stethoscope,
  CalendarDays,
  LogOut,
  HeartPulse,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { logoutthunk } from "@/store/slices/auth.slice";

interface SidebarProps {
  open?: boolean;
  onClose?: () => void;
}

const Sidebar = ({ open = false, onClose }: SidebarProps) => {
  const { user, role } = useAppSeletor((state) => state.auth);
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useAppDispatch()

  const adminMenu = [
    // {
    //   path: "/admin/dashboard",
    //   name: "Dashboard",
    //   icon: LayoutDashboard,
    // },
    {
      path: "/admin/doctor-management",
      name: "Doctor Management",
      icon: Stethoscope,
    },
    {
      path: "/admin/all-appointment",
      name: "Doctor Appointment",
      icon: CalendarDays,
    },
  ];

  const userMenu = [
    // {
    //   path: "/user/dashboard",
    //   name: "Dashboard",
    //   icon: LayoutDashboard,
    // },
    {
      path: "/user/my-appointment",
      name: "My Appointment",
      icon: CalendarDays,
    },
  ];

  const menu = role === "admin" ? adminMenu : userMenu;

  const handleLogout = async () => {
    try{
      const response =  await dispatch(logoutthunk()).unwrap()
      console.log("response", response)
      if(response.success === true){
         router.push("/login");
         toast.success(response.message)

      }
      

    }catch(error){
      toast.error(error as string)
      console.log(error)

    }
   
  };

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col
  border-r border-purple-500/30 bg-slate-950 transition-transform duration-300
  lg:translate-x-0
  ${open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        {/* Logo */}
        <div className="flex h-20 items-center justify-between border-b border-purple-500/30 px-6">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-purple-700/30 text-purple-400">
              <HeartPulse size={23} />
            </div>

            <div>
              <h2 className="text-lg font-bold text-white">MediCare</h2>
              <p className="text-xs text-purple-300/60">Healthcare Dashboard</p>
            </div>
          </Link>

          <button onClick={onClose} className="text-purple-300 lg:hidden">
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto px-4 py-7">
          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-widest text-purple-300/50">
            {role === "admin" ? "Administration" : "My Workspace"}
          </p>

          <nav className="space-y-2">
            {menu.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.path;

              return (
                <Link
                  key={item.path}
                  href={item.path}
                  onClick={onClose}
                  className={`group flex items-center gap-3 rounded-xl border px-4 py-3 text-sm font-medium transition-all
              ${
                isActive
                  ? "border-purple-500/30 bg-purple-700/30 text-purple-300 shadow-lg shadow-purple-950/30"
                  : "border-transparent text-slate-400 hover:border-purple-500/30 hover:bg-purple-700/20 hover:text-purple-300"
              }`}
                >
                  <Icon
                    size={20}
                    className={
                      isActive
                        ? "text-purple-400"
                        : "text-slate-500 group-hover:text-purple-400"
                    }
                  />

                  <span>{item.name}</span>

                  {item.name === "Doctor Appointment" && (
                    <span className="ml-auto size-2 rounded-full bg-purple-400" />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Profile */}
        <div className="border-t border-purple-500/30 p-4">
          <div className="mb-4 flex items-center gap-3 rounded-xl border border-purple-500/30 bg-purple-700/20 p-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-purple-600/30 font-bold text-purple-300">
              {user?.name?.charAt(0)?.toUpperCase() || "U"}
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-white">
                {user?.name || "User"}
              </p>
              <p className="truncate text-xs text-purple-300/60">
                {user?.email || ""}
              </p>
            </div>
          </div>

          <Button
            variant="outline"
            onClick={handleLogout}
            className="w-full justify-start gap-3 border-purple-500/30 bg-purple-700/20 text-purple-300 hover:bg-purple-700/40 hover:text-white"
          >
            <LogOut size={18} />
            Logout
          </Button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
