import { useRef } from 'react'

export default function Sidebar({
  documents,
  selectedId,
  onSelect,
  onUploadClick,
  isUploading,
}) {
  const fileRef = useRef(null)

  const handleFileChange = async (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    await onUploadClick(file)
    event.target.value = ''
  }

  return (
    <aside className="hidden h-full w-80 shrink-0 border-r border-white/10 bg-zinc-900/60 p-4 md:flex md:flex-col">
      <button
        type="button"
        onClick={() => fileRef.current?.click()}
        disabled={isUploading}
        className="mb-4 rounded-xl border border-white/10 bg-zinc-800 px-4 py-2 text-sm font-medium text-zinc-100 shadow-sm transition hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isUploading ? 'Uploading...' : 'Upload Document'}
      </button>
      <input
        ref={fileRef}
        type="file"
        className="hidden"
        accept=".pdf,.txt,.md,.doc,.docx"
        onChange={handleFileChange}
      />

      <div className="mb-3 text-xs uppercase tracking-wide text-zinc-500">Documents</div>

      <div className="scrollbar-thin flex-1 space-y-2 overflow-y-auto pr-1">
        {documents.length === 0 ? (
          <div className="rounded-xl border border-dashed border-white/10 p-4 text-sm text-zinc-500">
            No documents uploaded yet.
          </div>
        ) : (
          documents.map((doc) => {
            const isActive = selectedId === doc.id
            return (
              <button
                key={doc.id}
                type="button"
                onClick={() => onSelect(doc.id)}
                className={`w-full rounded-xl border p-3 text-left transition ${
                  isActive
                    ? 'border-indigo-500/40 bg-indigo-500/10 shadow-sm'
                    : 'border-white/10 bg-zinc-800/60 hover:bg-zinc-800'
                }`}
              >
                <div className="truncate text-sm font-medium text-zinc-100">{doc.name}</div>
                <div className="mt-1 text-xs text-zinc-400">{doc.meta ?? 'Ready'}</div>
              </button>
            )
          })
        )}
      </div>
    </aside>
  )
}
