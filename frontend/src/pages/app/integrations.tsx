import { motion } from 'motion/react'
import { Check, X, ExternalLink, RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { integrations } from '@/lib/mock-data'
import { formatDate } from '@/lib/utils'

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

const platformLogos: Record<string, string> = {
  twitter: '𝕏',
  linkedin: 'in',
  youtube: '▶️',
  tiktok: '♪',
  instagram: '📷',
  facebook: 'f',
  medium: 'M',
  substack: '📰',
  threads: '@',
  pinterest: '📌',
  reddit: '👽',
  discord: '💬',
}

export function IntegrationsPage() {
  const connectedCount = integrations.filter((i) => i.connected).length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-3xl font-bold">Integrations</h1>
          <p className="text-muted-foreground">
            Connect your social accounts to publish content directly.
          </p>
        </div>
        <Badge variant="secondary" className="text-base px-4 py-2">
          {connectedCount} of {integrations.length} connected
        </Badge>
      </div>

      {/* Connected */}
      <div>
        <h2 className="font-serif text-xl font-semibold mb-4">Connected Platforms</h2>
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
        >
          {integrations
            .filter((i) => i.connected)
            .map((integration) => (
              <motion.div key={integration.id} variants={item}>
                <Card className="border-green-500/30">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="h-12 w-12 rounded-xl bg-muted flex items-center justify-center text-2xl">
                          {platformLogos[integration.platform] || integration.icon}
                        </div>
                        <div>
                          <h3 className="font-semibold">{integration.name}</h3>
                          <p className="text-sm text-muted-foreground">
                            {integration.accountName}
                          </p>
                        </div>
                      </div>
                      <Badge variant="success" className="gap-1">
                        <Check className="h-3 w-3" />
                        Connected
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mb-4">
                      Connected {formatDate(integration.connectedAt!)}
                    </p>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="flex-1 gap-2">
                        <RefreshCw className="h-4 w-4" />
                        Reconnect
                      </Button>
                      <Button variant="ghost" size="sm" className="text-destructive">
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
        </motion.div>
      </div>

      {/* Available */}
      <div>
        <h2 className="font-serif text-xl font-semibold mb-4">Available Platforms</h2>
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
        >
          {integrations
            .filter((i) => !i.connected)
            .map((integration) => (
              <motion.div key={integration.id} variants={item}>
                <Card className="hover:border-primary/50 transition-colors">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="h-12 w-12 rounded-xl bg-muted flex items-center justify-center text-2xl">
                          {platformLogos[integration.platform] || integration.icon}
                        </div>
                        <div>
                          <h3 className="font-semibold">{integration.name}</h3>
                          <p className="text-sm text-muted-foreground">
                            Not connected
                          </p>
                        </div>
                      </div>
                    </div>
                    <Button variant="glow" className="w-full gap-2">
                      Connect
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
        </motion.div>
      </div>

      {/* API Access */}
      <Card>
        <CardHeader>
          <CardTitle>API Access</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
            <div>
              <h3 className="font-medium mb-1">Developer API</h3>
              <p className="text-sm text-muted-foreground">
                Integrate ClipLoom with your own applications
              </p>
            </div>
            <Badge variant="secondary">Enterprise Only</Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

