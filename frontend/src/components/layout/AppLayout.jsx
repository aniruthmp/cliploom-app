import { useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { Zap, LayoutDashboard, PlusCircle, FileVideo, Share2, Settings, LogOut, Menu, X, Bell } from "lucide-react";
import { Button } from "../ui/Button";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "../../lib/utils";

export function AppLayout() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const location = useLocation();

    const navItems = [
        { name: "Dashboard", path: "/app/dashboard", icon: LayoutDashboard },
        { name: "Create New", path: "/app/create", icon: PlusCircle },
        { name: "My Projects", path: "/app/projects", icon: FileVideo },
        { name: "Distribution", path: "/app/distribute", icon: Share2 },
        { name: "Settings", path: "/app/settings", icon: Settings },
    ];

    return (
        <div className="min-h-screen bg-background flex">
            {/* Sidebar (Desktop) */}
            <aside className="hidden md:flex flex-col w-64 border-r border-white/10 bg-black/20 backdrop-blur-xl fixed inset-y-0 left-0 z-50">
                <div className="p-6 flex items-center space-x-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                        <Zap className="w-5 h-5 text-white" fill="currentColor" />
                    </div>
                    <span className="text-xl font-bold font-heading tracking-tight">ClipLoom</span>
                </div>

                <nav className="flex-1 px-4 py-4 space-y-2">
                    {navItems.map((item) => {
                        const isActive = location.pathname === item.path;
                        return (
                            <Link key={item.path} to={item.path}>
                                <div className={cn(
                                    "flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200",
                                    isActive
                                        ? "bg-primary/10 text-primary border border-primary/20"
                                        : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
                                )}>
                                    <item.icon className={cn("w-5 h-5", isActive && "text-primary")} />
                                    <span className="font-medium">{item.name}</span>
                                </div>
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-4 border-t border-white/10">
                    <Link to="/login">
                        <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-red-400 hover:bg-red-500/10">
                            <LogOut className="w-5 h-5 mr-3" />
                            Sign Out
                        </Button>
                    </Link>
                </div>
            </aside>

            {/* Mobile Sidebar Overlay */}
            <AnimatePresence>
                {isSidebarOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsSidebarOpen(false)}
                            className="fixed inset-0 bg-black/80 z-40 md:hidden"
                        />
                        <motion.aside
                            initial={{ x: "-100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "-100%" }}
                            transition={{ type: "spring", bounce: 0, duration: 0.4 }}
                            className="fixed inset-y-0 left-0 w-64 bg-background border-r border-white/10 z-50 md:hidden flex flex-col"
                        >
                            <div className="p-6 flex items-center justify-between">
                                <div className="flex items-center space-x-2">
                                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                                        <Zap className="w-5 h-5 text-white" fill="currentColor" />
                                    </div>
                                    <span className="text-xl font-bold font-heading">ClipLoom</span>
                                </div>
                                <button onClick={() => setIsSidebarOpen(false)}>
                                    <X className="w-6 h-6 text-muted-foreground" />
                                </button>
                            </div>
                            <nav className="flex-1 px-4 py-4 space-y-2">
                                {navItems.map((item) => {
                                    const isActive = location.pathname === item.path;
                                    return (
                                        <Link key={item.path} to={item.path} onClick={() => setIsSidebarOpen(false)}>
                                            <div className={cn(
                                                "flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200",
                                                isActive
                                                    ? "bg-primary/10 text-primary border border-primary/20"
                                                    : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
                                            )}>
                                                <item.icon className={cn("w-5 h-5", isActive && "text-primary")} />
                                                <span className="font-medium">{item.name}</span>
                                            </div>
                                        </Link>
                                    );
                                })}
                            </nav>
                        </motion.aside>
                    </>
                )}
            </AnimatePresence>

            {/* Main Content */}
            <main className="flex-1 md:ml-64 min-h-screen flex flex-col">
                {/* Topbar */}
                <header className="h-16 border-b border-white/10 bg-background/50 backdrop-blur-md sticky top-0 z-30 px-4 sm:px-6 flex items-center justify-between">
                    <div className="flex items-center md:hidden">
                        <button onClick={() => setIsSidebarOpen(true)} className="text-muted-foreground hover:text-foreground">
                            <Menu className="w-6 h-6" />
                        </button>
                    </div>
                    <div className="flex-1 flex justify-end items-center space-x-4">
                        <button className="relative text-muted-foreground hover:text-primary transition-colors">
                            <Bell className="w-5 h-5" />
                            <span className="absolute top-0 right-0 w-2 h-2 bg-secondary rounded-full"></span>
                        </button>
                        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary to-secondary p-[2px]">
                            <div className="w-full h-full rounded-full bg-background overflow-hidden">
                                <img src="https://i.pravatar.cc/150?u=user" alt="User" className="w-full h-full object-cover" />
                            </div>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <div className="p-4 sm:p-6 lg:p-8 flex-1 overflow-y-auto">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}
