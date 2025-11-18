'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import Icon from './apiKeys/Icon';

const NAV_ITEMS = [
  { label: 'Overview', icon: '🏠', href: '/dashboards', active: true },
  { label: 'API Playground', icon: '💻', href: '/playground' },
  { label: 'Use Cases', icon: '✨', href: '#' },
  { label: 'Billing', icon: '💳', href: '#' },
  { label: 'Settings', icon: '⚙️', href: '#' },
  { label: 'Documentation', icon: '📄', href: '#', external: true },
  { label: 'MCP', icon: '🌐', href: '#', external: true },
];

function SocialIcon({ icon, label }) {
  return (
    <button type="button" title={label} className="rounded-full bg-[#f5f6fb] p-2 text-zinc-400 transition hover:text-zinc-700">
      <Icon name={icon} />
    </button>
  );
}

/**
 * Dashboard component provides the main layout with sidebar and header
 */
export default function Dashboard({ sidebarOpen, setSidebarOpen, children }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[#f5f6fb]">
      <div className="mx-auto flex max-w-6xl gap-10 px-4 py-10 sm:px-6 lg:px-8">
        {/* Mobile overlay */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-40 bg-black/50 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
        <aside
          className={`fixed left-0 top-0 z-50 h-full w-64 flex-shrink-0 rounded-4xl bg-white p-6 shadow-lg transition-transform duration-300 lg:relative lg:z-auto lg:shadow-sm ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
          }`}
        >
          {/* Close button for mobile */}
          <button
            onClick={() => setSidebarOpen(false)}
            className="mb-4 flex items-center justify-end text-zinc-500 hover:text-zinc-700 lg:hidden"
            aria-label="Close sidebar"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <div className="mb-10 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-zinc-100 text-lg font-semibold text-indigo-500">
              T
            </div>
            <div>
              <p className="text-sm text-zinc-500">Workspace</p>
              <p className="text-lg font-semibold text-zinc-900">Personal</p>
            </div>
          </div>
          <nav className="space-y-2">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href || (item.href === '/dashboards' && pathname === '/dashboards');
              const className = `flex items-center gap-3 rounded-3xl px-4 py-3 text-sm font-medium transition-all ${
                isActive ? 'bg-[#f5f6fb] text-indigo-600' : 'text-zinc-500 hover:bg-[#f5f6fb]'
              }`;

              if (item.external) {
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className={className}
                  >
                    <span>{item.icon}</span>
                    {item.label}
                  </a>
                );
              }

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={className}
                >
                  <span>{item.icon}</span>
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </aside>

        <main className="flex-1 space-y-8">
          <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-zinc-600 shadow-sm hover:bg-zinc-50"
                aria-label="Toggle sidebar"
              >
                {sidebarOpen ? (
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">Pages / Overview</p>
                <h1 className="mt-2 text-4xl font-semibold text-zinc-900">Overview</h1>
              </div>
            </div>
            <div className="flex items-center gap-4 rounded-full bg-white px-4 py-2 shadow-sm">
              <span className="flex items-center gap-2 text-sm font-medium text-emerald-600">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                Operational
              </span>
              <div className="flex gap-2 text-zinc-400">
                <SocialIcon label="GitHub" icon="github" />
                <SocialIcon label="Twitter" icon="twitter" />
                <SocialIcon label="Email" icon="mail" />
                <SocialIcon label="Theme" icon="moon" />
              </div>
            </div>
          </header>

          {children}
        </main>
      </div>
    </div>
  );
}

