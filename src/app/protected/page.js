'use client';

import { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Dashboard from '@/components/Dashboard';
import Toast from '@/components/Toast';

export default function ProtectedPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isValidating, setIsValidating] = useState(true);
  const [isValid, setIsValid] = useState(false);
  const [toast, setToast] = useState({ isVisible: false, message: '', type: '' });

  useEffect(() => {
    const validateApiKey = async () => {
      const apiKey = searchParams.get('key');

      if (!apiKey) {
        setIsValidating(false);
        setIsValid(false);
        showToast('No API key provided', 'error');
        return;
      }

      try {
        const response = await fetch('/api/keys/validate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ key: apiKey }),
        });

        const data = await response.json();

        setIsValidating(false);
        setIsValid(data.valid);

        if (data.valid) {
          showToast('Valid API key, /protected can be accessed', 'success');
        } else {
          showToast('Invalid API Key', 'error');
        }
      } catch (error) {
        console.error('Validation error:', error);
        setIsValidating(false);
        setIsValid(false);
        showToast('Error validating API key', 'error');
      }
    };

    validateApiKey();
  }, [searchParams]);

  const showToast = (message, type) => {
    setToast({ isVisible: true, message, type });
  };

  const hideToast = () => {
    setToast({ isVisible: false, message: '', type: '' });
  };

  return (
    <>
      <Dashboard sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen}>
        <section className="rounded-[32px] bg-white p-8 shadow-sm">
          <div className="mb-6">
            <h2 className="text-2xl font-semibold text-zinc-900">Protected Page</h2>
            <p className="mt-2 text-sm text-zinc-500">
              This page requires a valid API key to access.
            </p>
          </div>

          {isValidating ? (
            <div className="flex items-center justify-center py-12">
              <div className="text-sm text-zinc-500">Validating API key...</div>
            </div>
          ) : isValid ? (
            <div className="space-y-4">
              <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-6">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-emerald-500 flex items-center justify-center">
                    <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-emerald-900">Access Granted</h3>
                    <p className="text-sm text-emerald-700">Your API key is valid. You can access this protected page.</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 rounded-2xl bg-zinc-50 p-6">
                <h3 className="text-lg font-semibold text-zinc-900 mb-4">Protected Content</h3>
                <p className="text-sm text-zinc-600">
                  This is the protected content that is only accessible with a valid API key.
                </p>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl bg-rose-50 border border-rose-200 p-6">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-rose-500 flex items-center justify-center">
                  <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-rose-900">Access Denied</h3>
                  <p className="text-sm text-rose-700">Invalid API key. Please go back and enter a valid key.</p>
                </div>
              </div>
            </div>
          )}

          <div className="mt-6">
            <button
              onClick={() => router.push('/playground')}
              className="rounded-full border border-zinc-200 px-5 py-2 text-sm font-medium text-zinc-500 hover:bg-zinc-50 transition-colors"
            >
              Back to Playground
            </button>
          </div>
        </section>
      </Dashboard>

      <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.isVisible}
        onClose={hideToast}
      />
    </>
  );
}

