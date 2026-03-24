import { useMemo, useState } from 'react'
import Sidebar from './components/Sidebar'
import ChatMessages from './components/ChatMessages'
import ChatComposer from './components/ChatComposer'
import { askQuestion, uploadDocument } from './lib/api'

function makeId() {
  return globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`
}

export default function App() {
  const [documents, setDocuments] = useState([])
  const [selectedDocId, setSelectedDocId] = useState(null)
  const [messages, setMessages] = useState([])
  const [isThinking, setIsThinking] = useState(false)
  const [isUploading, setIsUploading] = useState(false)

  const selectedDoc = useMemo(
    () => documents.find((d) => d.id === selectedDocId) ?? null,
    [documents, selectedDocId],
  )

  const sendMessage = async (question) => {
    const userMsg = { id: makeId(), role: 'user', content: question }
    setMessages((m) => [...m, userMsg])
    setIsThinking(true)

    try {
      const { answer } = await askQuestion(question)
      const aiMsg = { id: makeId(), role: 'ai', content: answer }
      setMessages((m) => [...m, aiMsg])
    } catch (e) {
      const errMsg = {
        id: makeId(),
        role: 'ai',
        status: 'error',
        content: `Error: ${e?.message ?? 'Something went wrong'}`,
      }
      setMessages((m) => [...m, errMsg])
    } finally {
      setIsThinking(false)
    }
  }

  const handleUpload = async (file) => {
    setIsUploading(true)
    try {
      const data = await uploadDocument(file)
      const doc = {
        id: makeId(),
        name: file.name,
        meta: data?.chunks ? `${data.chunks} chunks` : 'Ready',
      }
      setDocuments((d) => [doc, ...d])
      setSelectedDocId(doc.id)
    } catch (e) {
      const errMsg = {
        id: makeId(),
        role: 'ai',
        status: 'error',
        content: `Upload failed: ${e?.message ?? 'Something went wrong'}`,
      }
      setMessages((m) => [...m, errMsg])
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <div className="h-screen w-screen bg-zinc-950 text-zinc-100">
      <div className="flex h-full overflow-hidden">
        <Sidebar
          documents={documents}
          selectedId={selectedDocId}
          onSelect={setSelectedDocId}
          onUploadClick={handleUpload}
          isUploading={isUploading}
        />

        <main className="relative flex min-w-0 flex-1 flex-col">
          <header className="border-b border-white/10 bg-zinc-950/40 backdrop-blur">
            <div className="mx-auto flex w-full max-w-4xl items-center justify-between gap-4 px-4 py-4">
              <div className="min-w-0">
                <div className="truncate text-sm font-semibold text-zinc-100">
                  AI Document Chat
                </div>
                <div className="truncate text-xs text-zinc-500">
                  {selectedDoc ? `Document: ${selectedDoc.name}` : 'No document selected'}
                </div>
              </div>
              <div className="text-xs text-zinc-500">
                {isThinking ? 'Generating…' : 'Ready'}
              </div>
            </div>
          </header>

          <ChatMessages messages={messages} isThinking={isThinking} />

          <ChatComposer
            disabled={isThinking || isUploading}
            onSend={sendMessage}
            placeholder={
              selectedDoc ? 'Ask a question…' : 'Upload a PDF, then ask a question…'
            }
          />
        </main>
      </div>
    </div>
  )
}

