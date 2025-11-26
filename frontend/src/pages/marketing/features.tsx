import { motion } from 'motion/react'
import { Link } from 'react-router'
import { ArrowRight, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { features, integrations } from '@/lib/mock-data'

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

const detailedFeatures = [
  {
    title: 'Content Ingestion',
    description: 'Support for all major content formats',
    items: ['Blog posts & articles', 'YouTube videos', 'Podcasts & audio', 'PDF documents', 'Presentation slides', 'Direct URL import'],
  },
  {
    title: 'AI Processing',
    description: 'Advanced AI that understands context',
    items: ['Smart content chunking', 'Auto-transcription', 'Key moment detection', 'Quote extraction', 'Hashtag generation', 'SEO optimization'],
  },
  {
    title: 'Brand Intelligence',
    description: 'Maintain your unique voice',
    items: ['Voice & tone analysis', 'Style guidelines', 'Custom vocabulary', 'Brand templates', 'Consistency scoring', 'A/B testing'],
  },
  {
    title: 'Distribution',
    description: 'Publish everywhere with one click',
    items: ['12+ platform integrations', 'Optimal timing suggestions', 'Bulk scheduling', 'Cross-posting', 'Native API publishing', 'Queue management'],
  },
]

export function FeaturesPage() {
  return (
    <div className="relative overflow-hidden">
      {/* Hero */}
      <section className="py-24 relative">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto text-center"
          >
            <Badge variant="secondary" className="mb-6">Features</Badge>
            <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6">
              Everything you need to{' '}
              <span className="gradient-text">scale your content</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Powerful AI tools designed for creators, marketers, and agencies who want to maximize their content's reach.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Core Features */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {features.map((feature, index) => (
              <motion.div key={feature.id} variants={item}>
                <Card className="h-full group hover:shadow-lg transition-all duration-300 hover:border-primary/50">
                  <CardContent className="p-8">
                    <div className="text-5xl mb-6">{feature.icon}</div>
                    <h3 className="font-serif text-2xl font-semibold mb-3 group-hover:text-primary transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground text-lg">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Detailed Features */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-3xl md:text-5xl font-bold mb-4">
              Built for every workflow
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              From ingestion to distribution, every step is optimized for efficiency.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {detailedFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="font-serif text-xl">{feature.title}</CardTitle>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardHeader>
                  <CardContent>
                    <ul className="grid grid-cols-2 gap-3">
                      {feature.items.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-sm">
                          <Check className="h-4 w-4 text-primary shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Integrations */}
      <section id="integrations" className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-3xl md:text-5xl font-bold mb-4">
              Connect to 12+ platforms
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Native integrations with all major social and content platforms.
            </p>
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto"
          >
            {integrations.map((integration) => (
              <motion.div key={integration.id} variants={item}>
                <Card className="px-6 py-4 hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{integration.icon}</span>
                    <span className="font-medium">{integration.name}</span>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
              Start repurposing smarter today
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              14-day free trial. No credit card required.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/register">
                <Button variant="glow" size="lg" className="gap-2">
                  Start Free Trial
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link to="/pricing">
                <Button variant="outline" size="lg">
                  View Pricing
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

