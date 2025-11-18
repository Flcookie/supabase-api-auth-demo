'use client';

import Icon from './Icon';
import UsageBadge from './UsageBadge';

/**
 * Masks an API key for display
 */
const maskKey = (key) => key.replace(/.(?=.{4})/g, '•');

/**
 * ApiKeysTable component displays the table of API keys
 */
export default function ApiKeysTable({
  apiKeys,
  loading,
  error,
  showKey,
  copiedId,
  deletingId,
  onShowKey,
  onCopy,
  onEdit,
  onDelete,
}) {
  if (loading) {
    return (
      <div className="flex h-40 items-center justify-center text-sm text-zinc-500">Loading API keys…</div>
    );
  }

  if (error) {
    return (
      <div className="flex h-40 items-center justify-center px-6 text-center text-sm text-rose-500">
        {error}
      </div>
    );
  }

  if (apiKeys.length === 0) {
    return (
      <div className="flex h-40 flex-col items-center justify-center gap-2 px-6 text-sm text-zinc-500">
        <p>No API keys yet.</p>
      </div>
    );
  }

  return (
    <div className="mt-8 overflow-hidden rounded-[28px] border border-zinc-100">
      <table className="w-full text-left text-sm">
        <thead className="bg-[#f9fafc] text-xs font-semibold uppercase tracking-wide text-zinc-500">
          <tr>
            <th className="px-6 py-4">Name</th>
            <th className="px-6 py-4">Type</th>
            <th className="px-6 py-4">Usage</th>
            <th className="px-6 py-4">Key</th>
            <th className="px-6 py-4 text-right">Options</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-100">
          {apiKeys.map((key) => (
            <tr key={key.id} className="bg-white">
              <td className="px-6 py-5 text-base font-semibold text-zinc-900">{key.name}</td>
              <td className="px-6 py-5">
                <span className="flex w-fit items-center rounded-full border border-zinc-200 px-4 py-1 text-xs font-semibold uppercase text-zinc-500">
                  {key.type}
                </span>
              </td>
              <td className="px-6 py-5">
                <UsageBadge value={key.usage ?? 0} />
              </td>
              <td className="px-6 py-5">
                <div className="flex items-center gap-3 font-mono text-sm text-zinc-800">
                  {showKey[key.id] ? key.key : maskKey(key.key)}
                  <button
                    onClick={() => onShowKey(key.id)}
                    className="rounded-full border border-zinc-200 p-2 text-zinc-500 hover:text-zinc-800"
                    title="Show or hide key"
                  >
                    <Icon name="eye" />
                  </button>
                  <button
                    onClick={() => onCopy(key.id, key.key)}
                    className="rounded-full border border-zinc-200 p-2 text-zinc-500 hover:text-zinc-800"
                    title="Copy key"
                  >
                    {copiedId === key.id ? <Icon name="check" /> : <Icon name="copy" />}
                  </button>
                </div>
              </td>
              <td className="px-6 py-5">
                <div className="flex items-center justify-end gap-2 text-zinc-400">
                  <button
                    onClick={() => onEdit(key)}
                    className="rounded-full border border-zinc-200 p-2 hover:text-indigo-500"
                    title="Edit key"
                  >
                    <Icon name="edit" />
                  </button>
                  <button
                    onClick={() => onDelete(key.id)}
                    className="rounded-full border border-zinc-200 p-2 hover:text-rose-500"
                    title="Delete key"
                    disabled={deletingId === key.id}
                  >
                    {deletingId === key.id ? (
                      <span className="text-xs text-rose-400">…</span>
                    ) : (
                      <Icon name="trash" />
                    )}
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

