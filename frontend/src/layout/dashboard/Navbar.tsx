"use client";

import { useAppSeletor } from "@/services/helper/redux";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

interface NavbarProps {
  onMenuClick?: () => void;
}

const Navbar = ({ onMenuClick }: NavbarProps) => {
  const { user } = useAppSeletor((state) => state.auth);
  const router = useRouter()

  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-purple-500/30 bg-slate-950/95 px-4 backdrop-blur-md sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          onClick={onMenuClick}
          className="text-purple-300 hover:bg-purple-700/20 lg:hidden"
        >
          <Menu size={22} />
        </Button>

        <div>
          <Button variant={"destructive"} onClick={()=> router.push("/")}>Back Home</Button>
        </div>

        <div>
          <h1 className="text-lg font-bold text-white sm:text-xl">
            Welcome back, {user?.name || "User"}!
          </h1>
          <p className="hidden text-sm text-purple-300/60 sm:block">
            Manage your healthcare activities from here.
          </p>
        </div>
      </div>

      
    </header>
  );
};

export default Navbar;
