// User Types
export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  role: 'creator' | 'admin' | 'member'
  plan: 'creator' | 'pro' | 'enterprise'
  createdAt: string
}

// Content Types
export type ContentType = 'blog' | 'video' | 'audio' | 'pdf' | 'slides' | 'social'
export type ContentStatus = 'draft' | 'processing' | 'ready' | 'published' | 'failed'
export type Platform = 'twitter' | 'linkedin' | 'youtube' | 'tiktok' | 'instagram' | 'facebook' | 'medium' | 'substack' | 'threads' | 'pinterest' | 'reddit' | 'discord'

export interface Content {
  id: string
  title: string
  type: ContentType
  status: ContentStatus
  sourceUrl?: string
  thumbnail?: string
  createdAt: string
  updatedAt: string
  outputs: ContentOutput[]
  analytics?: ContentAnalytics
}

export interface ContentOutput {
  id: string
  platform: Platform
  content: string
  mediaUrl?: string
  status: 'pending' | 'published' | 'scheduled'
  scheduledFor?: string
  publishedAt?: string
  engagement?: {
    views: number
    likes: number
    shares: number
    comments: number
  }
}

export interface ContentAnalytics {
  totalViews: number
  totalEngagement: number
  platforms: Record<Platform, {
    views: number
    engagement: number
  }>
}

// Recipe Types
export interface Recipe {
  id: string
  name: string
  description: string
  icon: string
  inputTypes: ContentType[]
  outputPlatforms: Platform[]
  isCustom: boolean
  createdAt: string
}

// Integration Types
export interface Integration {
  id: string
  platform: Platform
  name: string
  icon: string
  connected: boolean
  connectedAt?: string
  accountName?: string
}

// Team Types
export interface TeamMember {
  id: string
  user: User
  role: 'owner' | 'admin' | 'editor' | 'viewer'
  joinedAt: string
}

export interface TeamInvite {
  id: string
  email: string
  role: 'admin' | 'editor' | 'viewer'
  sentAt: string
  expiresAt: string
}

// Analytics Types
export interface AnalyticsData {
  date: string
  views: number
  engagement: number
  contentCreated: number
}

export interface PlatformStats {
  platform: Platform
  followers: number
  growth: number
  engagement: number
  posts: number
}

// Activity Types
export interface Activity {
  id: string
  type: 'content_created' | 'content_published' | 'recipe_used' | 'team_joined' | 'integration_connected'
  description: string
  timestamp: string
  user?: User
  metadata?: Record<string, unknown>
}

// Blog Types (for marketing site)
export interface BlogPost {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  author: {
    name: string
    avatar: string
    role: string
  }
  category: string
  tags: string[]
  coverImage: string
  publishedAt: string
  readingTime: number
}

// Pricing Types
export interface PricingPlan {
  id: string
  name: string
  price: number
  description: string
  features: string[]
  highlighted?: boolean
  cta: string
  ctaLink: string
}

// FAQ Types
export interface FAQ {
  question: string
  answer: string
}

// Testimonial Types
export interface Testimonial {
  id: string
  quote: string
  author: string
  role: string
  company: string
  avatar: string
  metric?: {
    value: string
    label: string
  }
}

