'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Dashboard from '@/components/Dashboard';

export default function PlaygroundPage() {
  const [apiKey, setApiKey] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const router = useRouter();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (apiKey.trim()) {
      // Navigate to /protected with the API key as a query parameter
      router.push(`/protected?key=${encodeURIComponent(apiKey.trim())}`);
    }
  };

  return (
    <Dashboard sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen}>
      <section className="rounded-[32px] bg-white p-8 shadow-sm">
        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-zinc-900">API Playground</h2>
          <p className="mt-2 text-sm text-zinc-500">
            Enter your API key to validate and access protected resources.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="apiKey" className="mb-2 block text-sm font-medium text-zinc-500">
              API Key
            </label>
            <input
              id="apiKey"
              type="text"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="Enter your API key"
              className="w-full rounded-2xl border border-zinc-200 px-4 py-3 font-mono text-sm focus:border-indigo-400 focus:outline-none"
              required
            />
          </div>

          <button
            type="submit"
            className="rounded-full bg-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 hover:bg-indigo-600 transition-colors"
          >
            Validate API Key
          </button>
        </form>
      </section>
    </Dashboard>
  );
}

