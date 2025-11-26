import type {
  User,
  Content,
  Recipe,
  Integration,
  TeamMember,
  AnalyticsData,
  PlatformStats,
  Activity,
  BlogPost,
  PricingPlan,
  FAQ,
  Testimonial,
  Platform,
} from '@/types'

// Current User
export const currentUser: User = {
  id: 'user-1',
  name: 'Sarah Chen',
  email: 'sarah@cliploom.ai',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
  role: 'admin',
  plan: 'pro',
  createdAt: '2024-01-15T00:00:00Z',
}

// Team Members
export const teamMembers: TeamMember[] = [
  {
    id: 'tm-1',
    user: currentUser,
    role: 'owner',
    joinedAt: '2024-01-15T00:00:00Z',
  },
  {
    id: 'tm-2',
    user: {
      id: 'user-2',
      name: 'Marcus Johnson',
      email: 'marcus@cliploom.ai',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus',
      role: 'member',
      plan: 'pro',
      createdAt: '2024-02-01T00:00:00Z',
    },
    role: 'admin',
    joinedAt: '2024-02-01T00:00:00Z',
  },
  {
    id: 'tm-3',
    user: {
      id: 'user-3',
      name: 'Emily Rodriguez',
      email: 'emily@cliploom.ai',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
      role: 'member',
      plan: 'pro',
      createdAt: '2024-03-10T00:00:00Z',
    },
    role: 'editor',
    joinedAt: '2024-03-10T00:00:00Z',
  },
]

// Content Library
export const contentLibrary: Content[] = [
  {
    id: 'content-1',
    title: 'The Future of AI in Content Creation',
    type: 'blog',
    status: 'published',
    thumbnail: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400',
    createdAt: '2024-11-20T10:00:00Z',
    updatedAt: '2024-11-21T14:30:00Z',
    outputs: [
      {
        id: 'out-1',
        platform: 'twitter',
        content: '🤖 AI is revolutionizing content creation! Here are 5 ways it\'s changing the game...',
        status: 'published',
        publishedAt: '2024-11-21T15:00:00Z',
        engagement: { views: 12500, likes: 342, shares: 89, comments: 45 },
      },
      {
        id: 'out-2',
        platform: 'linkedin',
        content: 'The landscape of content creation is evolving rapidly with AI...',
        status: 'published',
        publishedAt: '2024-11-21T15:30:00Z',
        engagement: { views: 8900, likes: 234, shares: 56, comments: 23 },
      },
    ],
    analytics: {
      totalViews: 21400,
      totalEngagement: 789,
      platforms: {
        twitter: { views: 12500, engagement: 476 },
        linkedin: { views: 8900, engagement: 313 },
      } as Record<Platform, { views: number; engagement: number }>,
    },
  },
  {
    id: 'content-2',
    title: 'Product Launch Keynote 2024',
    type: 'video',
    status: 'ready',
    sourceUrl: 'https://youtube.com/watch?v=example',
    thumbnail: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400',
    createdAt: '2024-11-18T09:00:00Z',
    updatedAt: '2024-11-19T11:00:00Z',
    outputs: [
      {
        id: 'out-3',
        platform: 'youtube',
        content: 'Full keynote video with captions',
        status: 'pending',
      },
      {
        id: 'out-4',
        platform: 'tiktok',
        content: '60-second highlight reel',
        status: 'pending',
      },
    ],
  },
  {
    id: 'content-3',
    title: 'Marketing Strategy Podcast Episode 42',
    type: 'audio',
    status: 'processing',
    thumbnail: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=400',
    createdAt: '2024-11-22T08:00:00Z',
    updatedAt: '2024-11-22T08:30:00Z',
    outputs: [],
  },
  {
    id: 'content-4',
    title: 'Q4 Business Report',
    type: 'pdf',
    status: 'ready',
    thumbnail: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400',
    createdAt: '2024-11-15T14:00:00Z',
    updatedAt: '2024-11-16T09:00:00Z',
    outputs: [
      {
        id: 'out-5',
        platform: 'linkedin',
        content: 'Key insights from our Q4 report...',
        status: 'scheduled',
        scheduledFor: '2024-11-25T10:00:00Z',
      },
    ],
  },
  {
    id: 'content-5',
    title: '10 Tips for Remote Work Success',
    type: 'blog',
    status: 'published',
    thumbnail: 'https://images.unsplash.com/photo-1587560699334-cc4ff634909a?w=400',
    createdAt: '2024-11-10T11:00:00Z',
    updatedAt: '2024-11-12T16:00:00Z',
    outputs: [
      {
        id: 'out-6',
        platform: 'twitter',
        content: '🏠 Working from home? Here are 10 tips to boost your productivity...',
        status: 'published',
        publishedAt: '2024-11-12T17:00:00Z',
        engagement: { views: 8700, likes: 198, shares: 67, comments: 32 },
      },
      {
        id: 'out-7',
        platform: 'instagram',
        content: 'Carousel post: 10 Remote Work Tips',
        mediaUrl: 'https://images.unsplash.com/photo-1587560699334-cc4ff634909a?w=400',
        status: 'published',
        publishedAt: '2024-11-12T18:00:00Z',
        engagement: { views: 15200, likes: 1203, shares: 145, comments: 89 },
      },
    ],
    analytics: {
      totalViews: 23900,
      totalEngagement: 1734,
      platforms: {
        twitter: { views: 8700, engagement: 297 },
        instagram: { views: 15200, engagement: 1437 },
      } as Record<Platform, { views: number; engagement: number }>,
    },
  },
  {
    id: 'content-6',
    title: 'Company Culture Presentation',
    type: 'slides',
    status: 'draft',
    thumbnail: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400',
    createdAt: '2024-11-21T13:00:00Z',
    updatedAt: '2024-11-21T13:00:00Z',
    outputs: [],
  },
]

// Recipes
export const recipes: Recipe[] = [
  {
    id: 'recipe-1',
    name: 'Blog to Social Suite',
    description: 'Transform blog posts into Twitter threads, LinkedIn posts, and Instagram carousels',
    icon: '📝',
    inputTypes: ['blog'],
    outputPlatforms: ['twitter', 'linkedin', 'instagram'],
    isCustom: false,
    createdAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'recipe-2',
    name: 'Video Clip Machine',
    description: 'Extract key moments from long videos for TikTok, Reels, and YouTube Shorts',
    icon: '🎬',
    inputTypes: ['video'],
    outputPlatforms: ['tiktok', 'instagram', 'youtube'],
    isCustom: false,
    createdAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'recipe-3',
    name: 'Podcast Repurposer',
    description: 'Convert podcast episodes into blog posts, audiograms, and social quotes',
    icon: '🎙️',
    inputTypes: ['audio'],
    outputPlatforms: ['twitter', 'linkedin', 'medium'],
    isCustom: false,
    createdAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'recipe-4',
    name: 'Document Digest',
    description: 'Summarize PDFs and reports into shareable social content',
    icon: '📄',
    inputTypes: ['pdf'],
    outputPlatforms: ['twitter', 'linkedin'],
    isCustom: false,
    createdAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'recipe-5',
    name: 'Slide Show Promo',
    description: 'Turn presentations into engaging social media content',
    icon: '📊',
    inputTypes: ['slides'],
    outputPlatforms: ['linkedin', 'twitter', 'instagram'],
    isCustom: false,
    createdAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'recipe-6',
    name: 'Thread Builder',
    description: 'Create viral Twitter threads from any long-form content',
    icon: '🧵',
    inputTypes: ['blog', 'pdf'],
    outputPlatforms: ['twitter', 'threads'],
    isCustom: false,
    createdAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'recipe-7',
    name: 'Newsletter to Everywhere',
    description: 'Distribute newsletter content across all platforms',
    icon: '📬',
    inputTypes: ['blog'],
    outputPlatforms: ['twitter', 'linkedin', 'facebook', 'medium', 'substack'],
    isCustom: false,
    createdAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'recipe-8',
    name: 'My Custom Recipe',
    description: 'Custom workflow for tech content distribution',
    icon: '⚡',
    inputTypes: ['blog', 'video'],
    outputPlatforms: ['twitter', 'linkedin', 'reddit', 'discord'],
    isCustom: true,
    createdAt: '2024-09-15T00:00:00Z',
  },
]

// Integrations
export const integrations: Integration[] = [
  { id: 'int-1', platform: 'twitter', name: 'Twitter/X', icon: '𝕏', connected: true, connectedAt: '2024-06-01T00:00:00Z', accountName: '@sarahcreates' },
  { id: 'int-2', platform: 'linkedin', name: 'LinkedIn', icon: 'in', connected: true, connectedAt: '2024-06-01T00:00:00Z', accountName: 'Sarah Chen' },
  { id: 'int-3', platform: 'youtube', name: 'YouTube', icon: '▶️', connected: true, connectedAt: '2024-07-15T00:00:00Z', accountName: 'Sarah Chen Media' },
  { id: 'int-4', platform: 'tiktok', name: 'TikTok', icon: '♪', connected: false },
  { id: 'int-5', platform: 'instagram', name: 'Instagram', icon: '📷', connected: true, connectedAt: '2024-08-20T00:00:00Z', accountName: '@sarah.creates' },
  { id: 'int-6', platform: 'facebook', name: 'Facebook', icon: 'f', connected: false },
  { id: 'int-7', platform: 'medium', name: 'Medium', icon: 'M', connected: true, connectedAt: '2024-09-01T00:00:00Z', accountName: '@sarahchen' },
  { id: 'int-8', platform: 'substack', name: 'Substack', icon: '📰', connected: false },
  { id: 'int-9', platform: 'threads', name: 'Threads', icon: '@', connected: true, connectedAt: '2024-10-01T00:00:00Z', accountName: '@sarahcreates' },
  { id: 'int-10', platform: 'pinterest', name: 'Pinterest', icon: '📌', connected: false },
  { id: 'int-11', platform: 'reddit', name: 'Reddit', icon: '👽', connected: false },
  { id: 'int-12', platform: 'discord', name: 'Discord', icon: '💬', connected: false },
]

// Analytics Data (30 days)
export const analyticsData: AnalyticsData[] = Array.from({ length: 30 }, (_, i) => {
  const date = new Date()
  date.setDate(date.getDate() - (29 - i))
  return {
    date: date.toISOString().split('T')[0],
    views: Math.floor(Math.random() * 5000) + 2000,
    engagement: Math.floor(Math.random() * 500) + 100,
    contentCreated: Math.floor(Math.random() * 5) + 1,
  }
})

// Platform Stats
export const platformStats: PlatformStats[] = [
  { platform: 'twitter', followers: 24500, growth: 12.5, engagement: 4.2, posts: 156 },
  { platform: 'linkedin', followers: 18200, growth: 8.3, engagement: 6.1, posts: 89 },
  { platform: 'instagram', followers: 45000, growth: 15.2, engagement: 5.8, posts: 234 },
  { platform: 'youtube', followers: 12800, growth: 22.1, engagement: 7.4, posts: 42 },
  { platform: 'medium', followers: 5600, growth: 6.8, engagement: 8.2, posts: 28 },
  { platform: 'threads', followers: 8900, growth: 45.6, engagement: 3.9, posts: 67 },
]

// Recent Activity
export const recentActivity: Activity[] = [
  {
    id: 'act-1',
    type: 'content_published',
    description: 'Published "The Future of AI in Content Creation" to Twitter and LinkedIn',
    timestamp: '2024-11-21T15:00:00Z',
    user: currentUser,
  },
  {
    id: 'act-2',
    type: 'content_created',
    description: 'Created new content from "Marketing Strategy Podcast Episode 42"',
    timestamp: '2024-11-22T08:00:00Z',
    user: currentUser,
  },
  {
    id: 'act-3',
    type: 'recipe_used',
    description: 'Used "Blog to Social Suite" recipe for content transformation',
    timestamp: '2024-11-20T14:30:00Z',
    user: teamMembers[1].user,
  },
  {
    id: 'act-4',
    type: 'integration_connected',
    description: 'Connected Threads account @sarahcreates',
    timestamp: '2024-10-01T09:00:00Z',
    user: currentUser,
  },
  {
    id: 'act-5',
    type: 'team_joined',
    description: 'Emily Rodriguez joined the team as Editor',
    timestamp: '2024-03-10T00:00:00Z',
    user: teamMembers[2].user,
  },
]

// Blog Posts (for marketing site)
export const blogPosts: BlogPost[] = [
  {
    id: 'blog-1',
    slug: 'future-of-content-repurposing',
    title: 'The Future of Content Repurposing: AI-Powered Distribution',
    excerpt: 'Discover how AI is transforming the way creators distribute content across multiple platforms while maintaining brand consistency.',
    content: '',
    author: {
      name: 'Alex Rivera',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
      role: 'Head of Content',
    },
    category: 'Industry Insights',
    tags: ['AI', 'Content Strategy', 'Automation'],
    coverImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800',
    publishedAt: '2024-11-20T10:00:00Z',
    readingTime: 8,
  },
  {
    id: 'blog-2',
    slug: 'maximize-reach-minimum-effort',
    title: 'Maximize Your Reach with Minimum Effort: A Creator\'s Guide',
    excerpt: 'Learn the strategies top creators use to amplify their content across 12+ platforms without burning out.',
    content: '',
    author: {
      name: 'Jordan Lee',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jordan',
      role: 'Creator Success Manager',
    },
    category: 'Creator Tips',
    tags: ['Productivity', 'Social Media', 'Growth'],
    coverImage: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800',
    publishedAt: '2024-11-15T14:00:00Z',
    readingTime: 6,
  },
  {
    id: 'blog-3',
    slug: 'brand-voice-ai-era',
    title: 'Maintaining Your Brand Voice in the AI Era',
    excerpt: 'How to leverage AI tools while preserving the authentic voice that makes your brand unique.',
    content: '',
    author: {
      name: 'Morgan Taylor',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Morgan',
      role: 'Brand Strategist',
    },
    category: 'Brand Building',
    tags: ['Branding', 'AI', 'Authenticity'],
    coverImage: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800',
    publishedAt: '2024-11-10T09:00:00Z',
    readingTime: 7,
  },
  {
    id: 'blog-4',
    slug: 'video-content-gold-mine',
    title: 'Your Video Content is a Gold Mine: Here\'s How to Extract Value',
    excerpt: 'Transform a single video into 50+ pieces of platform-optimized content with these proven strategies.',
    content: '',
    author: {
      name: 'Casey Kim',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Casey',
      role: 'Video Strategy Lead',
    },
    category: 'Video Marketing',
    tags: ['Video', 'Repurposing', 'ROI'],
    coverImage: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?w=800',
    publishedAt: '2024-11-05T11:00:00Z',
    readingTime: 10,
  },
]

// Pricing Plans
export const pricingPlans: PricingPlan[] = [
  {
    id: 'plan-creator',
    name: 'Creator',
    price: 29,
    description: 'Perfect for solo creators and freelancers',
    features: [
      '1 user seat',
      '5-10 content pieces/month',
      'Up to 5 platform integrations',
      'Basic brand training',
      'Email support',
      'Standard templates',
    ],
    cta: 'Get Started',
    ctaLink: '/register?plan=creator',
  },
  {
    id: 'plan-pro',
    name: 'Pro / Agency',
    price: 99,
    description: 'Ideal for small teams and agencies',
    features: [
      '3 user seats',
      '30-50 content pieces/month',
      'Up to 10 platform integrations',
      'Advanced brand AI',
      'White-label options',
      'Priority support',
      'Bulk processing',
      'Custom templates',
      'Analytics dashboard',
    ],
    highlighted: true,
    cta: 'Get Started',
    ctaLink: '/register?plan=pro',
  },
  {
    id: 'plan-enterprise',
    name: 'Enterprise',
    price: 299,
    description: 'For brands and large agencies',
    features: [
      '10+ user seats',
      'Up to 150 content pieces/month',
      '15+ platform integrations',
      'Custom brand models',
      'SSO & compliance',
      'Dedicated success manager',
      'API access',
      'Custom workflows',
      'Advanced analytics',
      'SLA guarantee',
    ],
    cta: 'Contact Sales',
    ctaLink: '/contact?type=enterprise',
  },
]

// FAQs
export const faqs: FAQ[] = [
  {
    question: 'What types of content can I repurpose with ClipLoom?',
    answer: 'ClipLoom supports a wide range of content formats including blog posts, videos, podcasts/audio files, PDFs, and presentation slides. Our AI can transform any of these into platform-optimized content for 12+ social media platforms.',
  },
  {
    question: 'How does the brand voice training work?',
    answer: 'Our AI analyzes your existing content to learn your unique voice, tone, and style. You can also provide style guidelines and examples. The AI then maintains this consistency across all generated content, ensuring everything sounds authentically you.',
  },
  {
    question: 'Can I edit the AI-generated content before publishing?',
    answer: 'Absolutely! You have full control over all generated content. Review, edit, and fine-tune any output before publishing. You can also set up approval workflows for team collaboration.',
  },
  {
    question: 'Which platforms do you integrate with?',
    answer: 'We currently support Twitter/X, LinkedIn, YouTube, TikTok, Instagram, Facebook, Medium, Substack, Threads, Pinterest, Reddit, and Discord. We\'re constantly adding new integrations based on user feedback.',
  },
  {
    question: 'Is my content secure?',
    answer: 'Yes, security is our top priority. We\'re SOC2 compliant and GDPR ready. Your content is encrypted at rest and in transit, and we never use your content to train our AI models without explicit permission.',
  },
  {
    question: 'Can I cancel my subscription anytime?',
    answer: 'Yes, you can cancel your subscription at any time. Your access will continue until the end of your current billing period. We also offer a 14-day free trial so you can test everything before committing.',
  },
  {
    question: 'Do you offer a free trial?',
    answer: 'Yes! All plans come with a 14-day free trial. No credit card required to start. You\'ll have full access to all features in your chosen plan during the trial period.',
  },
  {
    question: 'What kind of support do you offer?',
    answer: 'Creator plan includes email support. Pro plan gets priority support with faster response times. Enterprise customers get a dedicated success manager, phone support, and custom onboarding.',
  },
]

// Testimonials
export const testimonials: Testimonial[] = [
  {
    id: 'test-1',
    quote: 'We turned a 12-minute video into a week of cross-platform content in just 15 minutes. Our engagement increased 280% in the first month.',
    author: 'David Park',
    role: 'Content Director',
    company: 'TechFlow Media',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
    metric: { value: '12min → 7 days', label: 'Content transformation' },
  },
  {
    id: 'test-2',
    quote: 'Replaced our $8,000/month content repurposing contractor. Now handling 3x more content with better consistency.',
    author: 'Lisa Chen',
    role: 'Marketing VP',
    company: 'GrowthLabs',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa',
    metric: { value: '$8K/mo saved', label: 'Cost reduction' },
  },
  {
    id: 'test-3',
    quote: 'Expanded from 5 to 12 platforms without adding headcount. Brand voice stays perfect across all channels.',
    author: 'James Wilson',
    role: 'CEO',
    company: 'CreatorStudio',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James',
    metric: { value: '5 → 12 platforms', label: 'Platform expansion' },
  },
  {
    id: 'test-4',
    quote: 'The AI actually sounds like me. My audience can\'t tell the difference between AI-assisted and manually written posts.',
    author: 'Nina Patel',
    role: 'Influencer & Author',
    company: 'Self',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Nina',
  },
  {
    id: 'test-5',
    quote: 'Game changer for our agency. We now offer content repurposing as a premium service with incredible margins.',
    author: 'Marcus Thompson',
    role: 'Founder',
    company: 'Viral Agency',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus',
  },
]

// Dashboard Stats
export const dashboardStats = {
  contentCreated: 156,
  contentGrowth: 23,
  totalViews: 1240000,
  viewsGrowth: 18,
  engagement: 89400,
  engagementGrowth: 31,
  platforms: 6,
  platformsGrowth: 2,
  timeSaved: '47 hours',
  timeSavedGrowth: 15,
}

// Features for marketing page
export const features = [
  {
    id: 'feat-1',
    title: 'All-Content Platform',
    description: 'Handle text, video, audio, PDFs, and slides—all in one unified workflow. 300-400% greater reach proven.',
    icon: '🎯',
  },
  {
    id: 'feat-2',
    title: 'LLM Brand Adaptation',
    description: 'Advanced AI that truly learns your voice. Real-time personalization maintains authenticity across 12+ platforms.',
    icon: '🧠',
  },
  {
    id: 'feat-3',
    title: 'True Recipe Automation',
    description: 'Pre-built and custom workflows. One-click to transform and distribute up to 150 pieces monthly.',
    icon: '⚡',
  },
  {
    id: 'feat-4',
    title: 'Smart Analytics Loop',
    description: 'Built-in engagement tracking reveals what works. AI suggests optimizations for 2-3x better engagement.',
    icon: '📊',
  },
  {
    id: 'feat-5',
    title: 'Team & White-Label',
    description: 'Collaboration tools, approval workflows, and white-label options agencies need.',
    icon: '👥',
  },
  {
    id: 'feat-6',
    title: 'Enterprise-Ready',
    description: 'SOC2 track, GDPR compliance, SSO, and API access from day one. Your data never trains our models.',
    icon: '🔒',
  },
]

// How it works steps
export const howItWorksSteps = [
  {
    step: 1,
    title: 'Content Ingestion',
    description: 'Upload any format: blog, video, audio, PDF, slides, or direct URLs. Auto-transcription and smart chunking prepare your content.',
  },
  {
    step: 2,
    title: 'Recipe Selection',
    description: 'Choose from pre-built templates or create custom recipes. Preview AI-generated samples instantly.',
  },
  {
    step: 3,
    title: 'Brand Training',
    description: 'AI learns your unique voice, style, and messaging. Personalizes every output to maintain authenticity.',
  },
  {
    step: 4,
    title: 'Review & Adjust',
    description: 'Preview all outputs before publishing. Fine-tune with one-click edits or set to full automation.',
  },
  {
    step: 5,
    title: 'Multi-Platform Distribution',
    description: 'Publish instantly to 10+ networks via native APIs. Schedule for optimal times and track performance.',
  },
  {
    step: 6,
    title: 'Analytics & Optimization',
    description: 'Dashboard reveals top-performing content. AI suggests improvements, driving continuous optimization.',
  },
]

// Company stats for about page
export const companyStats = [
  { value: '50k+', label: 'Creators Empowered' },
  { value: '1M+', label: 'Assets Generated' },
  { value: '120+', label: 'Countries Reached' },
  { value: '#1', label: 'Product of the Month' },
]

