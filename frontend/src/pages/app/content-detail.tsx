import { useParams, Link } from 'react-router'
import { motion } from 'motion/react'
import {
  ArrowLeft,
  Edit,
  Trash2,
  Share2,
  Eye,
  ThumbsUp,
  MessageSquare,
  Clock,
  ExternalLink,
  Copy,
  Check,
} from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { contentLibrary } from '@/lib/mock-data'
import { formatDate, formatNumber } from '@/lib/utils'

export function ContentDetailPage() {
  const { id } = useParams()
  const content = contentLibrary.find((c) => c.id === id) || contentLibrary[0]
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const copyToClipboard = (text: string, outputId: string) => {
    navigator.clipboard.writeText(text)
    setCopiedId(outputId)
    setTimeout(() => setCopiedId(null), 2000)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/app/content">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <h1 className="font-serif text-2xl font-bold">{content.title}</h1>
            <div className="flex items-center gap-3 mt-1">
              <Badge variant="secondary" className="capitalize">
                {content.type}
              </Badge>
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
              <span className="text-sm text-muted-foreground">
                Created {formatDate(content.createdAt)}
              </span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="gap-2">
            <Edit className="h-4 w-4" />
            Edit
          </Button>
          <Button variant="ghost" size="icon" className="text-destructive">
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Preview */}
          <Card>
            <CardHeader>
              <CardTitle>Original Content</CardTitle>
            </CardHeader>
            <CardContent>
              {content.thumbnail && (
                <div className="aspect-video rounded-lg overflow-hidden mb-4">
                  <img
                    src={content.thumbnail}
                    alt={content.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              {content.sourceUrl && (
                <a
                  href={content.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-primary hover:underline"
                >
                  <ExternalLink className="h-4 w-4" />
                  View original source
                </a>
              )}
            </CardContent>
          </Card>

          {/* Outputs */}
          <Card>
            <CardHeader>
              <CardTitle>Generated Outputs ({content.outputs.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue={content.outputs[0]?.id || 'empty'}>
                {content.outputs.length > 0 ? (
                  <>
                    <TabsList className="w-full justify-start">
                      {content.outputs.map((output) => (
                        <TabsTrigger
                          key={output.id}
                          value={output.id}
                          className="capitalize"
                        >
                          {output.platform}
                        </TabsTrigger>
                      ))}
                    </TabsList>
                    {content.outputs.map((output) => (
                      <TabsContent key={output.id} value={output.id}>
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="space-y-4"
                        >
                          <div className="p-4 rounded-lg bg-muted/50 border">
                            <p className="whitespace-pre-wrap">{output.content}</p>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <Badge
                                variant={
                                  output.status === 'published'
                                    ? 'success'
                                    : output.status === 'scheduled'
                                    ? 'warning'
                                    : 'secondary'
                                }
                              >
                                {output.status}
                              </Badge>
                              {output.publishedAt && (
                                <span className="text-sm text-muted-foreground">
                                  Published {formatDate(output.publishedAt)}
                                </span>
                              )}
                              {output.scheduledFor && (
                                <span className="text-sm text-muted-foreground">
                                  Scheduled for {formatDate(output.scheduledFor)}
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-2">
                              <Button
                                variant="outline"
                                size="sm"
                                className="gap-2"
                                onClick={() => copyToClipboard(output.content, output.id)}
                              >
                                {copiedId === output.id ? (
                                  <Check className="h-4 w-4" />
                                ) : (
                                  <Copy className="h-4 w-4" />
                                )}
                                {copiedId === output.id ? 'Copied!' : 'Copy'}
                              </Button>
                              {output.status === 'pending' && (
                                <Button variant="glow" size="sm">
                                  Publish Now
                                </Button>
                              )}
                            </div>
                          </div>

                          {output.engagement && (
                            <div className="grid grid-cols-4 gap-4 pt-4 border-t">
                              <div className="text-center">
                                <Eye className="h-4 w-4 mx-auto mb-1 text-muted-foreground" />
                                <p className="font-bold">
                                  {formatNumber(output.engagement.views)}
                                </p>
                                <p className="text-xs text-muted-foreground">Views</p>
                              </div>
                              <div className="text-center">
                                <ThumbsUp className="h-4 w-4 mx-auto mb-1 text-muted-foreground" />
                                <p className="font-bold">
                                  {formatNumber(output.engagement.likes)}
                                </p>
                                <p className="text-xs text-muted-foreground">Likes</p>
                              </div>
                              <div className="text-center">
                                <Share2 className="h-4 w-4 mx-auto mb-1 text-muted-foreground" />
                                <p className="font-bold">
                                  {formatNumber(output.engagement.shares)}
                                </p>
                                <p className="text-xs text-muted-foreground">Shares</p>
                              </div>
                              <div className="text-center">
                                <MessageSquare className="h-4 w-4 mx-auto mb-1 text-muted-foreground" />
                                <p className="font-bold">
                                  {formatNumber(output.engagement.comments)}
                                </p>
                                <p className="text-xs text-muted-foreground">Comments</p>
                              </div>
                            </div>
                          )}
                        </motion.div>
                      </TabsContent>
                    ))}
                  </>
                ) : (
                  <div className="text-center py-12">
                    <Clock className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="font-medium mb-2">No outputs yet</h3>
                    <p className="text-muted-foreground mb-4">
                      {content.status === 'processing'
                        ? 'Content is being processed. Check back soon!'
                        : 'Use a recipe to generate outputs for this content.'}
                    </p>
                    <Link to="/app/recipes">
                      <Button variant="glow">Use a Recipe</Button>
                    </Link>
                  </div>
                )}
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Analytics Summary */}
          {content.analytics && (
            <Card>
              <CardHeader>
                <CardTitle>Performance</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-lg bg-muted/50 text-center">
                    <p className="text-2xl font-bold">
                      {formatNumber(content.analytics.totalViews)}
                    </p>
                    <p className="text-sm text-muted-foreground">Total Views</p>
                  </div>
                  <div className="p-4 rounded-lg bg-muted/50 text-center">
                    <p className="text-2xl font-bold">
                      {formatNumber(content.analytics.totalEngagement)}
                    </p>
                    <p className="text-sm text-muted-foreground">Engagements</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Link to="/app/recipes" className="block">
                <Button variant="outline" className="w-full justify-start gap-3">
                  <Share2 className="h-4 w-4" />
                  Transform with Recipe
                </Button>
              </Link>
              <Button variant="outline" className="w-full justify-start gap-3">
                <Copy className="h-4 w-4" />
                Duplicate Content
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start gap-3 text-destructive hover:text-destructive"
              >
                <Trash2 className="h-4 w-4" />
                Delete Content
              </Button>
            </CardContent>
          </Card>

          {/* Details */}
          <Card>
            <CardHeader>
              <CardTitle>Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Type</span>
                <span className="capitalize">{content.type}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Status</span>
                <span className="capitalize">{content.status}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Created</span>
                <span>{formatDate(content.createdAt)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Updated</span>
                <span>{formatDate(content.updatedAt)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Outputs</span>
                <span>{content.outputs.length}</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

