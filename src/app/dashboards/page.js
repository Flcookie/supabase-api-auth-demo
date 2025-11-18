'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import Dashboard from '@/components/Dashboard';
import ApiKeysTable from '@/components/apiKeys/ApiKeysTable';
import ApiKeyModal from '@/components/apiKeys/ApiKeyModal';
import { loadKeys, createKey, updateKey, deleteKey, generateKey } from '@/lib/apiKeys';

export default function DashboardsPage() {
  // State management
  const [apiKeys, setApiKeys] = useState([]);
  const [showKey, setShowKey] = useState({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingKey, setEditingKey] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    type: 'dev',
    usage: 0,
    key: '',
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [copiedId, setCopiedId] = useState(null);

  const usagePercentage = 39;

  // Load API keys on mount
  const handleLoadKeys = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await loadKeys();
      setApiKeys(data);
    } catch (err) {
      console.error(err);
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    handleLoadKeys();
  }, [handleLoadKeys]);

  // Copy to clipboard handler
  const handleCopy = async (id, value) => {
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = value;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1500);
    } catch (err) {
      console.error('Failed to copy', err);
      alert('Failed to copy API key. Please copy manually.');
    }
  };

  // Delete handler
  const handleDelete = async (id) => {
    if (!confirm('Delete this API key?')) return;
    try {
      setDeletingId(id);
      await deleteKey(id);
      setApiKeys((prev) => prev.filter((key) => key.id !== id));
    } catch (err) {
      console.error(err);
      alert(err.message);
    } finally {
      setDeletingId(null);
    }
  };

  // Show/hide key handler
  const handleShow = (id) => {
    setShowKey((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Open modal handler
  const handleOpenModal = (key) => {
    if (key) {
      setEditingKey(key);
      setFormData({
        name: key.name,
        type: key.type,
        usage: key.usage ?? 0,
        key: key.key,
      });
    } else {
      setEditingKey(null);
      setFormData({
        name: '',
        type: 'dev',
        usage: 0,
        key: '',
      });
    }
    setIsModalOpen(true);
  };

  // Submit handler (create/update)
  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      setSaving(true);
      const payload = {
        name: formData.name.trim() || 'new_key',
        type: formData.type,
        usage: Number(formData.usage) || 0,
        key: formData.key.trim() || generateKey(formData.type),
      };

      const savedKey = editingKey
        ? await updateKey(editingKey.id, payload)
        : await createKey(payload);

      setApiKeys((prev) =>
        editingKey ? prev.map((item) => (item.id === savedKey.id ? savedKey : item)) : [savedKey, ...prev]
      );

      setIsModalOpen(false);
      setEditingKey(null);
      setFormData({
        name: '',
        type: 'dev',
        usage: 0,
        key: '',
      });
    } catch (err) {
      console.error(err);
      alert(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dashboard sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen}>
      {/* Usage Section */}
      <section className="relative overflow-hidden rounded-[32px] bg-gradient-to-r from-[#a66cf2] via-[#ff8ab4] to-[#6ec7f9] p-8 text-white shadow-xl">
        <div className="absolute inset-0 opacity-30">
          <div className="h-full w-full bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.6),_transparent_60%)]" />
        </div>
        <div className="relative z-10 space-y-6">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-white/70">Current Plan</p>
            <h2 className="mt-2 text-4xl font-semibold">Researcher</h2>
          </div>
          <div className="grid gap-8 md:grid-cols-[2fr,1fr] md:items-center">
            <div>
              <p className="text-sm text-white/80">API Usage</p>
              <p className="text-xs text-white/60">Monthly plan</p>
              <div className="mt-4 h-2 w-full rounded-full bg-white/30">
                <div className="h-full rounded-full bg-white" style={{ width: `${usagePercentage / 10}%` }} />
              </div>
              <p className="mt-3 text-sm font-semibold">{usagePercentage} / 1,000 Credits</p>
            </div>
            <div className="flex flex-col gap-3 md:items-end">
              <button className="inline-flex items-center gap-2 rounded-full border border-white/60 px-5 py-2 text-sm font-semibold text-white/90">
                Manage Plan
              </button>
              <label className="inline-flex items-center gap-3 text-sm font-medium text-white/80">
                <span className="relative inline-flex h-5 w-9 flex-shrink-0 items-center rounded-full bg-white/30">
                  <span className="absolute left-1 h-3 w-3 rounded-full bg-white" />
                </span>
                Pay as you go
              </label>
            </div>
          </div>
        </div>
      </section>

      {/* API Keys Section */}
      <section className="rounded-[32px] bg-white p-8 shadow-sm">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-2xl font-semibold text-zinc-900">API Keys</h2>
              <button
                onClick={() => handleOpenModal()}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f5f6fb] text-lg text-zinc-500"
              >
                +
              </button>
            </div>
            <p className="mt-2 text-sm text-zinc-500">
              The key is used to authenticate your requests to the Research API. To learn more, see the{' '}
              <Link href="https://example.com/docs" className="text-indigo-500 underline">
                documentation
              </Link>{' '}
              page.
            </p>
          </div>
          <button
            onClick={() => handleOpenModal()}
            className="rounded-full bg-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20"
          >
            Create Key
          </button>
        </div>

        <ApiKeysTable
          apiKeys={apiKeys}
          loading={loading}
          error={error}
          showKey={showKey}
          copiedId={copiedId}
          deletingId={deletingId}
          onShowKey={handleShow}
          onCopy={handleCopy}
          onEdit={handleOpenModal}
          onDelete={handleDelete}
        />
      </section>

      {/* Modal */}
      <ApiKeyModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        editingKey={editingKey}
        formData={formData}
        setFormData={setFormData}
        onSubmit={handleSubmit}
        saving={saving}
      />
    </Dashboard>
  );
}
