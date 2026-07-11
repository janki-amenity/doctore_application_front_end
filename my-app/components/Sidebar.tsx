"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Users, 
  Calendar, 
  Pill, 
  Activity,
  Settings,
  LogOut,
  Stethoscope
} from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();

  // Determine the current role based on the path
  let currentRole = "admin";
  if (pathname.includes("/dashboard/doctor")) currentRole = "doctor";
  if (pathname.includes("/dashboard/nurse")) currentRole = "nurse";
  if (pathname.includes("/dashboard/pharmacist")) currentRole = "pharmacist";

  // Define navigation links based on role
  const navLinks = {
    admin: [
      { name: "Overview", href: "/dashboard/admin", icon: LayoutDashboard },
      { name: "Staff Management", href: "/dashboard/admin/staff", icon: Users },
      { name: "Settings", href: "/dashboard/admin/settings", icon: Settings },
    ],
    doctor: [
      { name: "My Appointments", href: "/dashboard/doctor", icon: Calendar },
      { name: "Patients", href: "/dashboard/doctor/patients", icon: Users },
    ],
    nurse: [
      { name: "Active Patients", href: "/dashboard/nurse", icon: Activity },
      { name: "Vitals Log", href: "/dashboard/nurse/vitals", icon: Stethoscope },
    ],
    pharmacist: [
      { name: "Inventory", href: "/dashboard/pharmacist", icon: Pill },
      { name: "Prescriptions", href: "/dashboard/pharmacist/prescriptions", icon: Activity },
    ],
  };

  const links = navLinks[currentRole as keyof typeof navLinks] || [];

  return (
    <div className="flex flex-col h-full bg-white border-r shadow-sm w-64">
      <div className="p-6 border-b">
        <Link href="/" className="flex items-center gap-2">
          <div className="bg-blue-600 p-2 rounded-lg">
            <Activity className="text-white w-6 h-6" />
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
            CareSync
          </span>
        </Link>
      </div>

      <div className="flex-1 overflow-y-auto py-6 px-4">
        <div className="mb-4">
          <p className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
            Main Menu
          </p>
          <nav className="space-y-1">
            {links.map((link) => {
              const isActive = pathname === link.href;
              const Icon = link.icon;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                    isActive
                      ? "bg-blue-50 text-blue-700 font-medium"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                  }`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? "text-blue-600" : "text-gray-400"}`} />
                  {link.name}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      <div className="p-4 border-t">
        <Link
          href="/login"
          className="flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-xl transition-colors"
        >
          <LogOut className="w-5 h-5" />
          Logout
        </Link>
      </div>
    </div>
  );
}
