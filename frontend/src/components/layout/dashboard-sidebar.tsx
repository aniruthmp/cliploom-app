import { Link, useLocation } from 'react-router'
import {
  LayoutDashboard,
  FileText,
  Upload,
  BookOpen,
  Palette,
  Plug,
  BarChart3,
  Users,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import { currentUser } from '@/lib/mock-data'
import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'

const mainNavItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/app' },
  { icon: FileText, label: 'Content Library', href: '/app/content' },
  { icon: Upload, label: 'Upload', href: '/app/upload' },
  { icon: BookOpen, label: 'Recipes', href: '/app/recipes' },
  { icon: Palette, label: 'Brand Settings', href: '/app/brand' },
  { icon: Plug, label: 'Integrations', href: '/app/integrations' },
  { icon: BarChart3, label: 'Analytics', href: '/app/analytics' },
]

const bottomNavItems = [
  { icon: Users, label: 'Team', href: '/app/team' },
  { icon: Settings, label: 'Settings', href: '/app/settings' },
]

export function DashboardSidebar() {
  const location = useLocation()
  const [collapsed, setCollapsed] = useState(false)

  const isActive = (href: string) => {
    if (href === '/app') {
      return location.pathname === '/app'
    }
    return location.pathname.startsWith(href)
  }

  return (
    <motion.aside
      initial={false}
      animate={{ width: collapsed ? 72 : 256 }}
      className="h-screen sticky top-0 border-r bg-card flex flex-col"
    >
      {/* Logo */}
      <div className="h-16 flex items-center justify-between px-4 border-b">
        <Link to="/app" className="flex items-center gap-2">
          <div className="relative h-8 w-8 shrink-0">
            <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-primary to-accent-glow" />
            <div className="absolute inset-[2px] rounded-md bg-card flex items-center justify-center">
              <span className="font-serif text-lg font-bold gradient-text">C</span>
            </div>
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                className="font-serif text-xl font-semibold overflow-hidden whitespace-nowrap"
              >
                ClipLoom
              </motion.span>
            )}
          </AnimatePresence>
        </Link>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 shrink-0"
          onClick={() => setCollapsed(!collapsed)}
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </Button>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {mainNavItems.map((item) => (
          <Link
            key={item.href}
            to={item.href}
            className={cn(
              'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200',
              isActive(item.href)
                ? 'bg-primary text-primary-foreground shadow-md'
                : 'text-muted-foreground hover:bg-muted hover:text-foreground'
            )}
          >
            <item.icon className="h-5 w-5 shrink-0" />
            <AnimatePresence>
              {!collapsed && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-sm font-medium overflow-hidden whitespace-nowrap"
                >
                  {item.label}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>
        ))}
      </nav>

      {/* Bottom Section */}
      <div className="p-3 space-y-1">
        <Separator className="mb-3" />
        {bottomNavItems.map((item) => (
          <Link
            key={item.href}
            to={item.href}
            className={cn(
              'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200',
              isActive(item.href)
                ? 'bg-primary text-primary-foreground shadow-md'
                : 'text-muted-foreground hover:bg-muted hover:text-foreground'
            )}
          >
            <item.icon className="h-5 w-5 shrink-0" />
            <AnimatePresence>
              {!collapsed && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-sm font-medium overflow-hidden whitespace-nowrap"
                >
                  {item.label}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>
        ))}

        {/* User */}
        <div
          className={cn(
            'flex items-center gap-3 px-3 py-3 mt-3 rounded-lg bg-muted/50',
            collapsed && 'justify-center px-0'
          )}
        >
          <Avatar className="h-9 w-9 shrink-0">
            <AvatarImage src={currentUser.avatar} />
            <AvatarFallback>{currentUser.name.slice(0, 2).toUpperCase()}</AvatarFallback>
          </Avatar>
          <AnimatePresence>
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 min-w-0"
              >
                <p className="text-sm font-medium truncate">{currentUser.name}</p>
                <p className="text-xs text-muted-foreground truncate capitalize">
                  {currentUser.plan} Plan
                </p>
              </motion.div>
            )}
          </AnimatePresence>
          <AnimatePresence>
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <Link to="/">
                  <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0">
                    <LogOut className="h-4 w-4" />
                  </Button>
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.aside>
  )
}

