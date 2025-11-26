import { motion } from 'motion/react'
import { Palette, Sparkles, MessageSquare, Save, RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'

export function BrandPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-3xl font-bold">Brand Settings</h1>
          <p className="text-muted-foreground">
            Train the AI to match your unique voice and style.
          </p>
        </div>
        <Button variant="glow" className="gap-2">
          <Save className="h-4 w-4" />
          Save Changes
        </Button>
      </div>

      {/* Training Status */}
      <Card className="border-primary/50">
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Sparkles className="h-6 w-6 text-primary" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-semibold">Brand Training Status</h3>
                <Badge variant="success">Trained</Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                Your brand voice model was last updated 3 days ago
              </p>
            </div>
            <Button variant="outline" className="gap-2">
              <RefreshCw className="h-4 w-4" />
              Retrain
            </Button>
          </div>
          <div className="mt-4">
            <div className="flex items-center justify-between text-sm mb-2">
              <span>Training Quality</span>
              <span className="text-primary">92%</span>
            </div>
            <Progress value={92} />
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="voice" className="space-y-6">
        <TabsList>
          <TabsTrigger value="voice" className="gap-2">
            <MessageSquare className="h-4 w-4" />
            Voice & Tone
          </TabsTrigger>
          <TabsTrigger value="style" className="gap-2">
            <Palette className="h-4 w-4" />
            Style Guide
          </TabsTrigger>
          <TabsTrigger value="samples" className="gap-2">
            <Sparkles className="h-4 w-4" />
            Sample Content
          </TabsTrigger>
        </TabsList>

        <TabsContent value="voice" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Brand Voice</CardTitle>
              <CardDescription>
                Define how your brand communicates with your audience
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="brand-name">Brand Name</Label>
                  <Input id="brand-name" defaultValue="Sarah Chen Media" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tagline">Tagline</Label>
                  <Input id="tagline" defaultValue="Empowering creators to scale" />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Tone of Voice</Label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {['Professional', 'Friendly', 'Casual', 'Authoritative'].map((tone) => (
                    <button
                      key={tone}
                      className={`p-3 rounded-lg border text-sm transition-all ${
                        tone === 'Friendly'
                          ? 'border-primary bg-primary/10 text-primary'
                          : 'hover:border-primary/50'
                      }`}
                    >
                      {tone}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Brand Description</Label>
                <textarea
                  id="description"
                  rows={4}
                  className="w-full px-3 py-2 rounded-lg border bg-background focus:ring-2 focus:ring-primary focus:outline-none resize-none"
                  defaultValue="We help content creators maximize their reach through smart repurposing and AI-powered distribution. Our approach is educational, supportive, and always actionable."
                />
              </div>

              <div className="space-y-4">
                <Label>Voice Characteristics</Label>
                <div className="space-y-3">
                  {[
                    { label: 'Formality', leftLabel: 'Casual', rightLabel: 'Formal', value: 35 },
                    { label: 'Humor', leftLabel: 'Serious', rightLabel: 'Humorous', value: 45 },
                    { label: 'Enthusiasm', leftLabel: 'Reserved', rightLabel: 'Energetic', value: 70 },
                    { label: 'Directness', leftLabel: 'Indirect', rightLabel: 'Direct', value: 80 },
                  ].map((char) => (
                    <div key={char.label} className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">{char.leftLabel}</span>
                        <span className="font-medium">{char.label}</span>
                        <span className="text-muted-foreground">{char.rightLabel}</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        defaultValue={char.value}
                        className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="style" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Content Guidelines</CardTitle>
              <CardDescription>
                Set preferences for how your content should be formatted
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                {[
                  { label: 'Use emojis in content', enabled: true },
                  { label: 'Include hashtags', enabled: true },
                  { label: 'Add call-to-actions', enabled: true },
                  { label: 'Use industry jargon', enabled: false },
                  { label: 'Include statistics when available', enabled: true },
                  { label: 'Ask questions to drive engagement', enabled: true },
                ].map((setting) => (
                  <div
                    key={setting.label}
                    className="flex items-center justify-between p-4 rounded-lg border"
                  >
                    <span className="font-medium">{setting.label}</span>
                    <Switch defaultChecked={setting.enabled} />
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                <Label htmlFor="keywords">Target Keywords</Label>
                <Input
                  id="keywords"
                  placeholder="content creation, productivity, social media..."
                  defaultValue="content repurposing, AI tools, creator economy, social media marketing"
                />
                <p className="text-sm text-muted-foreground">
                  Separate keywords with commas
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="avoid">Words to Avoid</Label>
                <Input
                  id="avoid"
                  placeholder="spam, cheap, buy now..."
                  defaultValue="guru, hustle, grind"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="samples" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Training Samples</CardTitle>
              <CardDescription>
                Provide examples of your best content to improve AI accuracy
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4">
                {[
                  {
                    platform: 'Twitter',
                    sample: "🚀 Just shipped a new feature! Here's what we learned about building in public...",
                    status: 'Analyzed',
                  },
                  {
                    platform: 'LinkedIn',
                    sample: "I've been thinking a lot about the future of content creation. Here's my take on why AI won't replace creators...",
                    status: 'Analyzed',
                  },
                  {
                    platform: 'Blog',
                    sample: "In this comprehensive guide, we'll explore the strategies that helped me grow from 0 to 50K followers...",
                    status: 'Analyzed',
                  },
                ].map((sample, index) => (
                  <div key={index} className="p-4 rounded-lg border">
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="secondary">{sample.platform}</Badge>
                      <Badge variant="success">{sample.status}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      "{sample.sample}"
                    </p>
                  </div>
                ))}
              </div>

              <Button variant="outline" className="w-full">
                + Add More Samples
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

