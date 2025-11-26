import { motion } from 'motion/react'
import { Link } from 'react-router'
import { ArrowRight, Upload, Wand2, Palette, Eye, Share2, BarChart3 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { howItWorksSteps } from '@/lib/mock-data'

const stepIcons = [Upload, Wand2, Palette, Eye, Share2, BarChart3]

export function HowItWorksPage() {
  return (
    <div className="relative overflow-hidden">
      {/* Hero */}
      <section className="py-24 relative">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/3 w-64 h-64 bg-accent-glow/20 rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto text-center"
          >
            <Badge variant="secondary" className="mb-6">How It Works</Badge>
            <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6">
              From input to impact in{' '}
              <span className="gradient-text">6 simple steps</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Our AI-powered workflow transforms your content into platform-optimized assets, maintaining your brand voice every step of the way.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Steps */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-12">
            {howItWorksSteps.map((step, index) => {
              const Icon = stepIcons[index]
              const isEven = index % 2 === 0

              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`flex items-center gap-8 ${isEven ? '' : 'flex-row-reverse'}`}
                >
                  {/* Content */}
                  <div className={`flex-1 ${isEven ? 'text-right' : 'text-left'}`}>
                    <Badge variant="outline" className="mb-4">Step {step.step}</Badge>
                    <h3 className="font-serif text-2xl md:text-3xl font-semibold mb-3">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground text-lg">
                      {step.description}
                    </p>
                  </div>

                  {/* Icon */}
                  <div className="shrink-0">
                    <div className="relative">
                      <div className="absolute inset-0 bg-primary/20 rounded-2xl blur-xl" />
                      <Card className="relative w-24 h-24 flex items-center justify-center border-primary/50">
                        <Icon className="h-10 w-10 text-primary" />
                      </Card>
                    </div>
                  </div>

                  {/* Spacer */}
                  <div className="flex-1" />
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Visual Flow */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
              See it in action
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Watch how a single piece of content becomes 50+ platform-ready assets.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <Card className="max-w-4xl mx-auto overflow-hidden">
              <CardContent className="p-0">
                <div className="aspect-video bg-gradient-to-br from-primary/10 to-accent-glow/10 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                      <div className="w-0 h-0 border-t-8 border-t-transparent border-l-12 border-l-primary border-b-8 border-b-transparent ml-1" />
                    </div>
                    <p className="text-muted-foreground">Demo video placeholder</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Time Comparison */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
              Time savings that add up
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Compare manual repurposing vs. ClipLoom AI.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Card className="border-destructive/50">
                <CardContent className="p-6">
                  <h3 className="font-serif text-xl font-semibold mb-4 text-destructive">
                    Without ClipLoom
                  </h3>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex justify-between">
                      <span>Write Twitter thread</span>
                      <span>30 min</span>
                    </li>
                    <li className="flex justify-between">
                      <span>Create LinkedIn post</span>
                      <span>20 min</span>
                    </li>
                    <li className="flex justify-between">
                      <span>Design Instagram carousel</span>
                      <span>45 min</span>
                    </li>
                    <li className="flex justify-between">
                      <span>Edit video clips</span>
                      <span>60 min</span>
                    </li>
                    <li className="flex justify-between">
                      <span>Schedule & publish</span>
                      <span>15 min</span>
                    </li>
                    <li className="flex justify-between font-semibold text-foreground border-t pt-3 mt-3">
                      <span>Total</span>
                      <span>2h 50min</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Card className="border-primary shadow-lg shadow-primary/20">
                <CardContent className="p-6">
                  <h3 className="font-serif text-xl font-semibold mb-4 text-primary">
                    With ClipLoom
                  </h3>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex justify-between">
                      <span>Upload content</span>
                      <span>1 min</span>
                    </li>
                    <li className="flex justify-between">
                      <span>Select recipe</span>
                      <span>30 sec</span>
                    </li>
                    <li className="flex justify-between">
                      <span>AI generates all assets</span>
                      <span>2 min</span>
                    </li>
                    <li className="flex justify-between">
                      <span>Review & adjust</span>
                      <span>5 min</span>
                    </li>
                    <li className="flex justify-between">
                      <span>One-click publish</span>
                      <span>30 sec</span>
                    </li>
                    <li className="flex justify-between font-semibold text-primary border-t pt-3 mt-3">
                      <span>Total</span>
                      <span>9 min</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-8"
          >
            <Badge variant="secondary" className="text-lg px-4 py-2">
              Save 95% of your time
            </Badge>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 relative">
        <div className="absolute inset-0 gradient-bg opacity-10" />
        <div className="container mx-auto px-4 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
              Ready to transform your workflow?
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Start your free 14-day trial and see the difference.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/register">
                <Button variant="glow" size="lg" className="gap-2">
                  Start Free Trial
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link to="/features">
                <Button variant="outline" size="lg">
                  Explore Features
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

