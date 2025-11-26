import { createBrowserRouter, RouterProvider } from 'react-router'
import { ThemeProvider } from '@/hooks/use-theme'
import { TooltipProvider } from '@/components/ui/tooltip'

// Layouts
import { MarketingLayout } from '@/components/layout/marketing-layout'
import { DashboardLayout } from '@/components/layout/dashboard-layout'

// Marketing Pages
import {
  LandingPage,
  FeaturesPage,
  HowItWorksPage,
  PricingPage,
  AboutPage,
  BlogPage,
  ContactPage,
} from '@/pages/marketing'

// Auth Pages
import { LoginPage, RegisterPage } from '@/pages/auth'

// Dashboard Pages
import {
  DashboardPage,
  ContentLibraryPage,
  ContentDetailPage,
  UploadPage,
  RecipesPage,
  BrandPage,
  IntegrationsPage,
  AnalyticsPage,
  TeamPage,
  SettingsPage,
} from '@/pages/app'

const router = createBrowserRouter([
  // Marketing Routes
  {
    path: '/',
    element: <MarketingLayout />,
    children: [
      { index: true, element: <LandingPage /> },
      { path: 'features', element: <FeaturesPage /> },
      { path: 'how-it-works', element: <HowItWorksPage /> },
      { path: 'pricing', element: <PricingPage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'blog', element: <BlogPage /> },
      { path: 'contact', element: <ContactPage /> },
    ],
  },

  // Auth Routes
  { path: '/login', element: <LoginPage /> },
  { path: '/register', element: <RegisterPage /> },

  // Dashboard Routes
  {
    path: '/app',
    element: <DashboardLayout />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'content', element: <ContentLibraryPage /> },
      { path: 'content/:id', element: <ContentDetailPage /> },
      { path: 'upload', element: <UploadPage /> },
      { path: 'recipes', element: <RecipesPage /> },
      { path: 'brand', element: <BrandPage /> },
      { path: 'integrations', element: <IntegrationsPage /> },
      { path: 'analytics', element: <AnalyticsPage /> },
      { path: 'team', element: <TeamPage /> },
      { path: 'settings', element: <SettingsPage /> },
    ],
  },
])

function App() {
  return (
    <ThemeProvider defaultTheme="system" storageKey="cliploom-theme">
      <TooltipProvider>
        <RouterProvider router={router} />
      </TooltipProvider>
    </ThemeProvider>
  )
}

export default App
