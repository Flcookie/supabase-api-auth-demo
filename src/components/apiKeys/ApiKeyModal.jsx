'use client';

import { generateKey } from '@/lib/apiKeys';

function Field({ label, children }) {
  return (
    <label className="text-sm font-medium text-zinc-500">
      <span className="mb-2 block text-zinc-400">{label}</span>
      {children}
    </label>
  );
}

/**
 * ApiKeyModal component for creating/editing API keys
 */
export default function ApiKeyModal({ isOpen, onClose, editingKey, formData, setFormData, onSubmit, saving }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 backdrop-blur-sm">
      <div className="w-full max-w-lg rounded-3xl bg-white p-8 shadow-2xl">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-zinc-400">API Keys</p>
            <h3 className="mt-1 text-2xl font-semibold text-zinc-900">
              {editingKey ? 'Edit API key' : 'Create API key'}
            </h3>
          </div>
          <button onClick={onClose} className="rounded-full bg-zinc-100 px-3 py-1 text-sm text-zinc-500">
            Close
          </button>
        </div>
        <form className="space-y-5" onSubmit={onSubmit}>
          <Field label="Name">
            <input
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full rounded-2xl border border-zinc-200 px-4 py-3 text-sm focus:border-indigo-400 focus:outline-none"
              placeholder="default"
              required
            />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Type">
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="w-full rounded-2xl border border-zinc-200 px-4 py-3 text-sm focus:border-indigo-400 focus:outline-none"
              >
                <option value="dev">Dev</option>
                <option value="prod">Prod</option>
              </select>
            </Field>
            <Field label="Usage %">
              <input
                type="number"
                min={0}
                max={100}
                value={formData.usage}
                onChange={(e) => setFormData({ ...formData, usage: e.target.value })}
                className="w-full rounded-2xl border border-zinc-200 px-4 py-3 text-sm focus:border-indigo-400 focus:outline-none"
              />
            </Field>
          </div>
          <Field label="Key (optional)">
            <input
              value={formData.key}
              onChange={(e) => setFormData({ ...formData, key: e.target.value })}
              className="w-full rounded-2xl border border-zinc-200 px-4 py-3 font-mono text-sm focus:border-indigo-400 focus:outline-none"
              placeholder="tvly-dev-xxxx"
            />
          </Field>
          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-zinc-200 px-5 py-2 text-sm font-medium text-zinc-500"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded-full bg-indigo-500 px-6 py-2 text-sm font-semibold text-white shadow-md shadow-indigo-500/30 disabled:opacity-50"
            >
              {editingKey ? 'Save' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

