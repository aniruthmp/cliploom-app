import { Outlet } from 'react-router'
import { MarketingHeader } from './marketing-header'
import { MarketingFooter } from './marketing-footer'

export function MarketingLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <MarketingHeader />
      <main className="flex-1">
        <Outlet />
      </main>
      <MarketingFooter />
    </div>
  )
}

