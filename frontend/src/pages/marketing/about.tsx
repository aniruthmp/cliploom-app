import { motion } from 'motion/react'
import { Link } from 'react-router'
import { ArrowRight, Target, Heart, Zap, Globe } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { companyStats } from '@/lib/mock-data'

const values = [
  {
    icon: Target,
    title: 'Creator-First',
    description: 'Every feature is designed with creators in mind. We build tools that amplify creativity, not replace it.',
  },
  {
    icon: Heart,
    title: 'Authenticity',
    description: 'Your brand voice matters. Our AI learns and preserves what makes your content uniquely yours.',
  },
  {
    icon: Zap,
    title: 'Efficiency',
    description: 'Time is your most valuable asset. We help you reclaim hours every week without sacrificing quality.',
  },
  {
    icon: Globe,
    title: 'Global Reach',
    description: 'Content transcends borders. We help creators reach audiences across 120+ countries.',
  },
]

const team = [
  {
    name: 'Alexandra Chen',
    role: 'CEO & Co-founder',
    bio: 'Former Product Lead at Notion. Stanford CS.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alexandra',
  },
  {
    name: 'Marcus Williams',
    role: 'CTO & Co-founder',
    bio: 'Ex-Google AI researcher. MIT PhD.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=MarcusW',
  },
  {
    name: 'Sofia Rodriguez',
    role: 'Head of Product',
    bio: 'Built content tools at Buffer and HubSpot.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sofia',
  },
  {
    name: 'David Kim',
    role: 'Head of AI',
    bio: 'Led NLP research at OpenAI.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=DavidK',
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

export function AboutPage() {
  return (
    <div className="relative overflow-hidden">
      {/* Hero */}
      <section className="py-24 relative">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto text-center"
          >
            <Badge variant="secondary" className="mb-6">About Us</Badge>
            <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6">
              Built for the{' '}
              <span className="gradient-text">modern content engine</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              The creator economy is booming, but the tools to manage it are fragmented. We're changing that.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="prose prose-lg dark:prose-invert max-w-none"
            >
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6 text-center">
                Our Story
              </h2>
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <p className="text-muted-foreground text-lg">
                    Creators and marketers spend up to <strong>70% of their time</strong> just reformatting content for different platforms. This kills creative momentum and limits reach.
                  </p>
                  <p className="text-muted-foreground text-lg mt-4">
                    We built ClipLoom AI to solve this. By combining advanced LLMs with deep brand intelligence, we empower you to <strong>multiply your reach without multiplying your effort</strong>.
                  </p>
                  <p className="text-muted-foreground text-lg mt-4">
                    Whether you're a solo creator or an enterprise brand, our mission is to help you tell your story everywhere, instantly.
                  </p>
                </div>
                <div className="relative">
                  <div className="absolute inset-0 bg-primary/20 rounded-2xl blur-2xl" />
                  <Card className="relative">
                    <CardContent className="p-8 text-center">
                      <div className="text-6xl mb-4">🎯</div>
                      <h3 className="font-serif text-xl font-semibold mb-2">Our Mission</h3>
                      <p className="text-muted-foreground">
                        Democratize content distribution so every creator can compete at scale.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto"
          >
            {companyStats.map((stat) => (
              <motion.div key={stat.label} variants={item} className="text-center">
                <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">
                  {stat.value}
                </div>
                <div className="text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
              Our Values
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              The principles that guide everything we build.
            </p>
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto"
          >
            {values.map((value) => (
              <motion.div key={value.title} variants={item}>
                <Card className="h-full text-center hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <value.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-serif text-lg font-semibold mb-2">{value.title}</h3>
                    <p className="text-muted-foreground text-sm">{value.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
              Meet the Team
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              A passionate team of creators, engineers, and dreamers.
            </p>
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto"
          >
            {team.map((member) => (
              <motion.div key={member.name} variants={item}>
                <Card className="text-center hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <Avatar className="w-20 h-20 mx-auto mb-4">
                      <AvatarImage src={member.avatar} />
                      <AvatarFallback>{member.name.slice(0, 2)}</AvatarFallback>
                    </Avatar>
                    <h3 className="font-semibold mb-1">{member.name}</h3>
                    <p className="text-primary text-sm mb-2">{member.role}</p>
                    <p className="text-muted-foreground text-sm">{member.bio}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Careers */}
      <section id="careers" className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <Badge variant="secondary" className="mb-4">We're Hiring</Badge>
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
              Join our team
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              We're looking for passionate people to help us revolutionize content creation. Remote-first, competitive compensation, and meaningful work.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact?type=careers">
                <Button variant="glow" size="lg" className="gap-2">
                  View Open Positions
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
            </div>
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
              Ready to transform your content?
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Join thousands of creators who trust ClipLoom.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/register">
                <Button variant="glow" size="lg" className="gap-2">
                  Start Free Trial
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="outline" size="lg">
                  Contact Us
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

