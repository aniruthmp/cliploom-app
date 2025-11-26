import { motion } from 'motion/react'
import { Link } from 'react-router'
import {
  FileText,
  Eye,
  ThumbsUp,
  Share2,
  TrendingUp,
  Clock,
  ArrowRight,
  Plus,
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Progress } from '@/components/ui/progress'
import {
  dashboardStats,
  contentLibrary,
  recentActivity,
  recipes,
} from '@/lib/mock-data'
import { formatNumber, formatDate } from '@/lib/utils'

const stats = [
  {
    title: 'Content Created',
    value: dashboardStats.contentCreated,
    growth: dashboardStats.contentGrowth,
    icon: FileText,
    color: 'text-blue-500',
  },
  {
    title: 'Total Views',
    value: dashboardStats.totalViews,
    growth: dashboardStats.viewsGrowth,
    icon: Eye,
    color: 'text-green-500',
  },
  {
    title: 'Engagement',
    value: dashboardStats.engagement,
    growth: dashboardStats.engagementGrowth,
    icon: ThumbsUp,
    color: 'text-purple-500',
  },
  {
    title: 'Time Saved',
    value: dashboardStats.timeSaved,
    growth: dashboardStats.timeSavedGrowth,
    icon: Clock,
    color: 'text-orange-500',
  },
]

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
}

export function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back! Here's what's happening with your content.
          </p>
        </div>
        <Link to="/app/upload">
          <Button variant="glow" className="gap-2">
            <Plus className="h-4 w-4" />
            New Content
          </Button>
        </Link>
      </div>

      {/* Stats Grid */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid gap-4 md:grid-cols-2 lg:grid-cols-4"
      >
        {stats.map((stat) => (
          <motion.div key={stat.title} variants={item}>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.title}</p>
                    <p className="text-2xl font-bold mt-1">
                      {typeof stat.value === 'number'
                        ? formatNumber(stat.value)
                        : stat.value}
                    </p>
                  </div>
                  <div className={`p-3 rounded-full bg-muted ${stat.color}`}>
                    <stat.icon className="h-5 w-5" />
                  </div>
                </div>
                <div className="flex items-center gap-1 mt-3 text-sm">
                  <TrendingUp className="h-4 w-4 text-green-500" />
                  <span className="text-green-500">+{stat.growth}%</span>
                  <span className="text-muted-foreground">from last month</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent Content */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="font-serif">Recent Content</CardTitle>
              <Link to="/app/content">
                <Button variant="ghost" size="sm" className="gap-1">
                  View all
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {contentLibrary.slice(0, 4).map((content) => (
                  <Link
                    key={content.id}
                    to={`/app/content/${content.id}`}
                    className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted transition-colors"
                  >
                    <div className="h-12 w-12 rounded-lg overflow-hidden bg-muted shrink-0">
                      {content.thumbnail ? (
                        <img
                          src={content.thumbnail}
                          alt={content.title}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="h-full w-full flex items-center justify-center">
                          <FileText className="h-6 w-6 text-muted-foreground" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{content.title}</p>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Badge variant="secondary" className="text-xs">
                          {content.type}
                        </Badge>
                        <span>{formatDate(content.createdAt)}</span>
                      </div>
                    </div>
                    <Badge
                      variant={
                        content.status === 'published'
                          ? 'success'
                          : content.status === 'processing'
                          ? 'warning'
                          : 'secondary'
                      }
                    >
                      {content.status}
                    </Badge>
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions & Activity */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="font-serif">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Link to="/app/upload" className="block">
                <Button variant="outline" className="w-full justify-start gap-3">
                  <Plus className="h-4 w-4" />
                  Upload New Content
                </Button>
              </Link>
              <Link to="/app/recipes" className="block">
                <Button variant="outline" className="w-full justify-start gap-3">
                  <Share2 className="h-4 w-4" />
                  Use a Recipe
                </Button>
              </Link>
              <Link to="/app/analytics" className="block">
                <Button variant="outline" className="w-full justify-start gap-3">
                  <TrendingUp className="h-4 w-4" />
                  View Analytics
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle className="font-serif">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.slice(0, 4).map((activity) => (
                  <div key={activity.id} className="flex items-start gap-3">
                    <Avatar className="h-8 w-8 shrink-0">
                      <AvatarImage src={activity.user?.avatar} />
                      <AvatarFallback>
                        {activity.user?.name.slice(0, 2) || 'CL'}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm line-clamp-2">{activity.description}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {formatDate(activity.timestamp)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Popular Recipes */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="font-serif">Popular Recipes</CardTitle>
          <Link to="/app/recipes">
            <Button variant="ghost" size="sm" className="gap-1">
              View all
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {recipes.slice(0, 4).map((recipe) => (
              <Link
                key={recipe.id}
                to="/app/recipes"
                className="p-4 rounded-lg border hover:border-primary hover:shadow-md transition-all"
              >
                <div className="text-3xl mb-3">{recipe.icon}</div>
                <h3 className="font-medium mb-1">{recipe.name}</h3>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {recipe.description}
                </p>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Usage Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="font-serif">Monthly Usage</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Content Pieces</span>
                <span className="text-sm text-muted-foreground">32 / 50</span>
              </div>
              <Progress value={64} />
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Platform Posts</span>
                <span className="text-sm text-muted-foreground">145 / 200</span>
              </div>
              <Progress value={72} />
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">AI Credits</span>
                <span className="text-sm text-muted-foreground">8,500 / 10,000</span>
              </div>
              <Progress value={85} />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

