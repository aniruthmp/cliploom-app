import { motion } from 'motion/react'
import { Link } from 'react-router'
import { Check, ArrowRight, HelpCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { pricingPlans, faqs } from '@/lib/mock-data'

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

export function PricingPage() {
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
            <Badge variant="secondary" className="mb-6">Pricing</Badge>
            <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6">
              Simple pricing,{' '}
              <span className="gradient-text">powerful results</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Start free. Scale as you grow. All plans include a 14-day trial.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-12 pb-24">
        <div className="container mx-auto px-4">
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto"
          >
            {pricingPlans.map((plan) => (
              <motion.div key={plan.id} variants={item}>
                <Card
                  className={`h-full relative ${
                    plan.highlighted
                      ? 'border-primary shadow-xl shadow-primary/20 scale-105'
                      : ''
                  }`}
                >
                  {plan.highlighted && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <Badge className="bg-primary px-4 py-1">Most Popular</Badge>
                    </div>
                  )}
                  <CardHeader className="text-center pb-4">
                    <CardTitle className="font-serif text-2xl">{plan.name}</CardTitle>
                    <div className="mt-4">
                      <span className="text-5xl font-bold">${plan.price}</span>
                      <span className="text-muted-foreground">/month</span>
                    </div>
                    <p className="text-muted-foreground mt-2">{plan.description}</p>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <ul className="space-y-3 mb-8">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Link to={plan.ctaLink} className="block">
                      <Button
                        variant={plan.highlighted ? 'glow' : 'outline'}
                        className="w-full"
                        size="lg"
                      >
                        {plan.cta}
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-center text-muted-foreground mt-8"
          >
            All prices in USD. Billed monthly. Annual billing available with 20% discount.
          </motion.p>
        </div>
      </section>

      {/* Feature Comparison */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
              Compare plans
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Find the perfect plan for your content needs.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <Card>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left p-4 font-medium">Feature</th>
                        <th className="text-center p-4 font-medium">Creator</th>
                        <th className="text-center p-4 font-medium bg-primary/5">Pro</th>
                        <th className="text-center p-4 font-medium">Enterprise</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { feature: 'Content pieces/month', creator: '5-10', pro: '30-50', enterprise: '150+' },
                        { feature: 'User seats', creator: '1', pro: '3', enterprise: '10+' },
                        { feature: 'Platform integrations', creator: '5', pro: '10', enterprise: '15+' },
                        { feature: 'Brand training', creator: 'Basic', pro: 'Advanced', enterprise: 'Custom' },
                        { feature: 'White-label', creator: '—', pro: '✓', enterprise: '✓' },
                        { feature: 'API access', creator: '—', pro: '—', enterprise: '✓' },
                        { feature: 'SSO', creator: '—', pro: '—', enterprise: '✓' },
                        { feature: 'Dedicated manager', creator: '—', pro: '—', enterprise: '✓' },
                        { feature: 'Support', creator: 'Email', pro: 'Priority', enterprise: '24/7 Phone' },
                      ].map((row) => (
                        <tr key={row.feature} className="border-b last:border-b-0">
                          <td className="p-4 text-sm">{row.feature}</td>
                          <td className="text-center p-4 text-sm text-muted-foreground">{row.creator}</td>
                          <td className="text-center p-4 text-sm bg-primary/5">{row.pro}</td>
                          <td className="text-center p-4 text-sm text-muted-foreground">{row.enterprise}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <HelpCircle className="h-12 w-12 text-primary mx-auto mb-4" />
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
              Frequently asked questions
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Everything you need to know about ClipLoom.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`faq-${index}`}
                  className="border rounded-lg px-4"
                >
                  <AccordionTrigger className="text-left hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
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
              Still have questions?
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Our team is here to help. Let's find the perfect plan for you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button variant="glow" size="lg" className="gap-2">
                  Contact Sales
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link to="/register">
                <Button variant="outline" size="lg">
                  Start Free Trial
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

