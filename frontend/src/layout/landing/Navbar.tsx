"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAppDispatch, useAppSeletor } from "@/services/helper/redux";
import { Button } from "@/components/ui/button";
import { logoutthunk } from "@/store/slices/auth.slice";
import { toast } from "sonner";

const Navbar = () => {
  const pathname = usePathname();
  const { user, role } = useAppSeletor((state) => state.auth);
  const dispatch = useAppDispatch();
  const router = useRouter();

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Doctors", path: "/doctors" },
  ];

  const handleLogout = async () => {
    try {
      const response = await dispatch(logoutthunk()).unwrap();
      console.log("response", response);
      if (response.success === true) {
        router.push("/login");
        toast.success(response.message);
      }
    } catch (error) {
      toast.error(error as string);
      console.log(error);
    }
  };


  const handleDashboard = ()=>{
    if(role === "admin"){
      router.push("/admin/all-appointment")
    }
    if(role === "user"){
      router.push("/user/my-appointment")
    }

  }

  return (
    <nav className="w-full bg-[#17121f] border-b border-purple-900/40 px-6 md:px-12 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-purple-400">
          MediCare
        </Link>

        {/* Navigation Menu */}
        <div className="flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              className={`font-medium transition ${
                pathname === item.path
                  ? "text-purple-400"
                  : "text-gray-300 hover:text-purple-400"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>
        {user ? (
          <div className="flex items-center gap-3">
            <Button
            onClick={handleLogout}
            className="px-5 py-2 rounded-lg text-purple-300 border border-purple-500/60 hover:bg-purple-500/10 transition"
          >
            Logout
          </Button>
          <Button
            onClick={handleDashboard}
            className="px-5 py-2 rounded-lg text-purple-300 border border-purple-500/60 hover:bg-purple-500/10 transition"
          >
            Dashboard
          </Button>
          </div>
          
        ) : (
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="px-5 py-2 rounded-lg text-purple-300 border border-purple-500/60 hover:bg-purple-500/10 transition"
            >
              Login
            </Link>

            <Link
              href="/register"
              className="px-5 py-2 rounded-lg bg-purple-700 text-white hover:bg-purple-600 transition"
            >
              Register
            </Link>
          </div>
        )}
    
      </div>
    </nav>
  );
};

export default Navbar;
