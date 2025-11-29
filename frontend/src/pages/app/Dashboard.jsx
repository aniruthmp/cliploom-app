import { userStats, recentProjects } from "../../data/app";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { motion } from "framer-motion";
import { ArrowUpRight, Plus, Clock, CheckCircle, AlertCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "../../lib/utils";

export default function Dashboard() {
    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                    <p className="text-muted-foreground">Welcome back, here's what's happening with your content.</p>
                </div>
                <Link to="/app/create">
                    <Button variant="neon" className="w-full sm:w-auto">
                        <Plus className="w-4 h-4 mr-2" /> Create New Project
                    </Button>
                </Link>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="bg-white/5 border-white/10">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Views</CardTitle>
                        <ArrowUpRight className="h-4 w-4 text-green-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{userStats.totalViews}</div>
                        <p className="text-xs text-muted-foreground text-green-500">{userStats.viewsGrowth} from last month</p>
                    </CardContent>
                </Card>
                <Card className="bg-white/5 border-white/10">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Engagement</CardTitle>
                        <ArrowUpRight className="h-4 w-4 text-green-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{userStats.totalEngagement}</div>
                        <p className="text-xs text-muted-foreground text-green-500">{userStats.engagementGrowth} from last month</p>
                    </CardContent>
                </Card>
                <Card className="bg-white/5 border-white/10">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Active Projects</CardTitle>
                        <Clock className="h-4 w-4 text-primary" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{userStats.activeProjects}</div>
                        <p className="text-xs text-muted-foreground">Currently processing</p>
                    </CardContent>
                </Card>
                <Card className="bg-white/5 border-white/10">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Completed</CardTitle>
                        <CheckCircle className="h-4 w-4 text-secondary" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{userStats.completedProjects}</div>
                        <p className="text-xs text-muted-foreground">All time</p>
                    </CardContent>
                </Card>
            </div>

            {/* Recent Projects */}
            <div>
                <h2 className="text-xl font-bold mb-4">Recent Projects</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {recentProjects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card className="hover:bg-white/5 transition-colors border-white/10 overflow-hidden group">
                                <div className="aspect-video relative bg-black/50">
                                    <img src={project.thumbnail} alt={project.title} className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity" />
                                    <div className="absolute top-2 right-2">
                                        <span className={cn(
                                            "px-2 py-1 rounded-full text-xs font-bold uppercase",
                                            project.status === "Completed" ? "bg-green-500/20 text-green-500" :
                                                project.status === "Processing" ? "bg-blue-500/20 text-blue-500" :
                                                    "bg-yellow-500/20 text-yellow-500"
                                        )}>
                                            {project.status}
                                        </span>
                                    </div>
                                </div>
                                <CardHeader className="pb-2">
                                    <CardTitle className="text-lg truncate">{project.title}</CardTitle>
                                    <CardDescription>{project.platform} • {project.date}</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="w-full bg-white/10 rounded-full h-1.5 mb-4">
                                        <div
                                            className="bg-primary h-1.5 rounded-full transition-all duration-500"
                                            style={{ width: `${project.progress}%` }}
                                        />
                                    </div>
                                    <Link to={`/app/editor/${project.id}`}>
                                        <Button variant="outline" size="sm" className="w-full">
                                            {project.status === "Completed" ? "View Details" : "Continue Editing"}
                                        </Button>
                                    </Link>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
