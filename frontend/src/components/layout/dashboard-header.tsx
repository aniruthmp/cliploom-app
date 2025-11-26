import { Bell, Search, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ThemeToggle } from '@/components/shared/theme-toggle'
import { Link } from 'react-router'

interface DashboardHeaderProps {
  title?: string
  description?: string
}

export function DashboardHeader({ title, description }: DashboardHeaderProps) {
  return (
    <header className="h-16 border-b bg-background/80 backdrop-blur-lg sticky top-0 z-40">
      <div className="h-full px-6 flex items-center justify-between">
        {/* Left - Title or Search */}
        <div className="flex items-center gap-4">
          {title ? (
            <div>
              <h1 className="font-serif text-xl font-semibold">{title}</h1>
              {description && (
                <p className="text-sm text-muted-foreground">{description}</p>
              )}
            </div>
          ) : (
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search content, recipes..."
                className="w-[300px] pl-9 bg-muted/50"
              />
            </div>
          )}
        </div>

        {/* Right - Actions */}
        <div className="flex items-center gap-3">
          <Link to="/app/upload">
            <Button variant="glow" size="sm" className="gap-2">
              <Plus className="h-4 w-4" />
              New Content
            </Button>
          </Link>
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="h-5 w-5" />
            <span className="absolute top-1 right-1 h-2 w-2 bg-primary rounded-full" />
          </Button>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}

