import { useState } from 'react'
import { Link } from 'react-router'
import { motion } from 'motion/react'
import {
  Search,
  Filter,
  Grid3X3,
  List,
  Plus,
  MoreVertical,
  FileText,
  Video,
  Mic,
  FileIcon,
  Presentation,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { contentLibrary } from '@/lib/mock-data'
import { formatDate } from '@/lib/utils'
import type { ContentType, ContentStatus } from '@/types'

const typeIcons: Record<ContentType, typeof FileText> = {
  blog: FileText,
  video: Video,
  audio: Mic,
  pdf: FileIcon,
  slides: Presentation,
  social: FileText,
}

const statusColors: Record<ContentStatus, 'default' | 'secondary' | 'success' | 'warning' | 'destructive'> = {
  draft: 'secondary',
  processing: 'warning',
  ready: 'info',
  published: 'success',
  failed: 'destructive',
}

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
}

export function ContentLibraryPage() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [searchQuery, setSearchQuery] = useState('')
  const [typeFilter, setTypeFilter] = useState<string>('all')
  const [statusFilter, setStatusFilter] = useState<string>('all')

  const filteredContent = contentLibrary.filter((content) => {
    const matchesSearch = content.title.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesType = typeFilter === 'all' || content.type === typeFilter
    const matchesStatus = statusFilter === 'all' || content.status === statusFilter
    return matchesSearch && matchesType && matchesStatus
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-3xl font-bold">Content Library</h1>
          <p className="text-muted-foreground">
            Manage and organize all your content in one place.
          </p>
        </div>
        <Link to="/app/upload">
          <Button variant="glow" className="gap-2">
            <Plus className="h-4 w-4" />
            New Content
          </Button>
        </Link>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search content..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            <div className="flex gap-2">
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="blog">Blog</SelectItem>
                  <SelectItem value="video">Video</SelectItem>
                  <SelectItem value="audio">Audio</SelectItem>
                  <SelectItem value="pdf">PDF</SelectItem>
                  <SelectItem value="slides">Slides</SelectItem>
                </SelectContent>
              </Select>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="processing">Processing</SelectItem>
                  <SelectItem value="ready">Ready</SelectItem>
                  <SelectItem value="published">Published</SelectItem>
                </SelectContent>
              </Select>
              <div className="flex border rounded-lg">
                <Button
                  variant={viewMode === 'grid' ? 'secondary' : 'ghost'}
                  size="icon"
                  onClick={() => setViewMode('grid')}
                >
                  <Grid3X3 className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'secondary' : 'ghost'}
                  size="icon"
                  onClick={() => setViewMode('list')}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Content Grid/List */}
      {viewMode === 'grid' ? (
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {filteredContent.map((content) => {
            const TypeIcon = typeIcons[content.type]
            return (
              <motion.div key={content.id} variants={item}>
                <Link to={`/app/content/${content.id}`}>
                  <Card className="group hover:shadow-lg transition-all duration-300 overflow-hidden">
                    <div className="aspect-video relative bg-muted">
                      {content.thumbnail ? (
                        <img
                          src={content.thumbnail}
                          alt={content.title}
                          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="h-full w-full flex items-center justify-center">
                          <TypeIcon className="h-12 w-12 text-muted-foreground" />
                        </div>
                      )}
                      <Badge
                        variant={statusColors[content.status]}
                        className="absolute top-2 right-2"
                      >
                        {content.status}
                      </Badge>
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-medium line-clamp-1 group-hover:text-primary transition-colors">
                        {content.title}
                      </h3>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <TypeIcon className="h-4 w-4" />
                          <span className="capitalize">{content.type}</span>
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {formatDate(content.createdAt)}
                        </span>
                      </div>
                      {content.outputs.length > 0 && (
                        <div className="mt-3 pt-3 border-t">
                          <span className="text-xs text-muted-foreground">
                            {content.outputs.length} output{content.outputs.length > 1 ? 's' : ''} generated
                          </span>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            )
          })}
        </motion.div>
      ) : (
        <Card>
          <CardContent className="p-0">
            <div className="divide-y">
              {filteredContent.map((content) => {
                const TypeIcon = typeIcons[content.type]
                return (
                  <Link
                    key={content.id}
                    to={`/app/content/${content.id}`}
                    className="flex items-center gap-4 p-4 hover:bg-muted/50 transition-colors"
                  >
                    <div className="h-14 w-14 rounded-lg overflow-hidden bg-muted shrink-0">
                      {content.thumbnail ? (
                        <img
                          src={content.thumbnail}
                          alt={content.title}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="h-full w-full flex items-center justify-center">
                          <TypeIcon className="h-6 w-6 text-muted-foreground" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium truncate">{content.title}</h3>
                      <div className="flex items-center gap-3 mt-1 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1 capitalize">
                          <TypeIcon className="h-4 w-4" />
                          {content.type}
                        </span>
                        <span>{formatDate(content.createdAt)}</span>
                        {content.outputs.length > 0 && (
                          <span>{content.outputs.length} outputs</span>
                        )}
                      </div>
                    </div>
                    <Badge variant={statusColors[content.status]}>
                      {content.status}
                    </Badge>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" onClick={(e) => e.preventDefault()}>
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>Edit</DropdownMenuItem>
                        <DropdownMenuItem>Duplicate</DropdownMenuItem>
                        <DropdownMenuItem>Archive</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </Link>
                )
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {filteredContent.length === 0 && (
        <div className="text-center py-12">
          <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="font-medium mb-2">No content found</h3>
          <p className="text-muted-foreground mb-4">
            {searchQuery || typeFilter !== 'all' || statusFilter !== 'all'
              ? 'Try adjusting your filters'
              : 'Upload your first piece of content to get started'}
          </p>
          <Link to="/app/upload">
            <Button variant="glow" className="gap-2">
              <Plus className="h-4 w-4" />
              Upload Content
            </Button>
          </Link>
        </div>
      )}
    </div>
  )
}

